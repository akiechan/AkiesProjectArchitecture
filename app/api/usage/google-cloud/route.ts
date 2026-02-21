import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

const MAPS_PROJECT_ID = process.env.GOOGLE_MAPS_PROJECT_ID!;
const GEMINI_PROJECT_ID = process.env.GOOGLE_GEMINI_PROJECT_ID!;

// Map API key credential IDs to project names
const credentialToProject: Record<string, string> = {
  'apikey:AIzaSyDqVH46vghudMYAHSCDRB26gnVfcsPYJYk': 'PlanMyKids',
  'apikey:AIzaSyDVZyIDvrJ3hGDkQ0edqmvAnWiYsHm_-jI': 'KanjiKids',
  'apikey:6d15c51f-cea8-4797-8a3d-f675613e3f1b': 'KanjiKids',
  'apikey:d6e2474c-ef0c-49bf-a1b7-de97dc0775c8': 'Pillio',
  'apikey:AIzaSyAfcdVHli7us50UWPRMrjFNf0XnAHiqs5k': 'Pillio',
};

// Friendly method names
const methodNames: Record<string, string> = {
  'google.cloud.vision.v1.ImageAnnotator.BatchAnnotateImages': 'OCR (BatchAnnotate)',
  'google.places.Details.Http': 'Place Details',
  'google.places.TextSearch.Http': 'Text Search',
  'google.maps.BaseMap.Javascript': 'Map Loads',
  'google.places.Geocoding.Http': 'Geocoding (Neighborhood)',
  'google.maps.places.v1.Places.SearchText': 'Text Search (New)',
  'google.maps.places.v1.Places.GetPlace': 'Place Details (New)',
  'google.maps.places.v1.Places.SearchNearby': 'Nearby Search (New)',
  'google.ai.generativelanguage.v1beta.GenerativeService.GenerateContent': 'Generate Content',
  'google.ai.generativelanguage.v1.GenerativeService.GenerateContent': 'Generate Content (v1)',
};

interface ServiceConfig {
  projectId: string;
  serviceId: string;
  label: string;
  costPer1000: number;
  freeTier: number;
}

const services: ServiceConfig[] = [
  { projectId: MAPS_PROJECT_ID, serviceId: 'vision.googleapis.com', label: 'Vision API', costPer1000: 1.50, freeTier: 1000 },
  { projectId: MAPS_PROJECT_ID, serviceId: 'places-backend.googleapis.com', label: 'Places API', costPer1000: 17.00, freeTier: 0 },
  { projectId: MAPS_PROJECT_ID, serviceId: 'maps-backend.googleapis.com', label: 'Maps JS API', costPer1000: 7.00, freeTier: 0 },
  { projectId: MAPS_PROJECT_ID, serviceId: 'geocoding-backend.googleapis.com', label: 'Geocoding / Neighborhood', costPer1000: 5.00, freeTier: 0 },
  { projectId: MAPS_PROJECT_ID, serviceId: 'places.googleapis.com', label: 'Places API (New)', costPer1000: 17.00, freeTier: 0 },
  { projectId: GEMINI_PROJECT_ID, serviceId: 'generativelanguage.googleapis.com', label: 'Gemini AI', costPer1000: 0, freeTier: 999999 },
];

interface MethodBreakdown {
  method: string;
  project: string;
  requests: number;
  successRequests: number;
  errorRequests: number;
}

interface TimeSeries {
  metric?: { labels?: Record<string, string> };
  resource?: { labels?: Record<string, string> };
  points?: Array<{ value?: { int64Value?: string } }>;
}

async function getDetailedUsage(token: string, projectId: string, serviceId: string, startTime: string, endTime: string) {
  const filter = encodeURIComponent(
    `metric.type="serviceruntime.googleapis.com/api/request_count" AND resource.labels.service="${serviceId}"`
  );
  const url = `https://monitoring.googleapis.com/v3/projects/${projectId}/timeSeries?filter=${filter}&interval.startTime=${startTime}&interval.endTime=${endTime}`;

  const res = await fetch(url, {
    headers: { Authorization: `Bearer ${token}` },
    cache: 'no-store',
  });
  const data = await res.json();

  let total = 0;
  const byProject: Record<string, number> = {};
  const methods: MethodBreakdown[] = [];
  const methodMap: Record<string, MethodBreakdown> = {};

  for (const ts of (data.timeSeries || []) as TimeSeries[]) {
    const resLabels = ts.resource?.labels || {};
    const metricLabels = ts.metric?.labels || {};
    const credId = resLabels.credential_id || 'unknown';
    const method = resLabels.method || 'unknown';
    const responseCode = metricLabels.response_code || '0';
    const isSuccess = responseCode.startsWith('2');

    let count = 0;
    for (const pt of ts.points || []) {
      count += parseInt(pt.value?.int64Value || '0', 10);
    }

    total += count;
    const project = credentialToProject[credId] || 'Unknown';
    byProject[project] = (byProject[project] || 0) + count;

    const key = `${method}|${project}`;
    if (!methodMap[key]) {
      methodMap[key] = {
        method: methodNames[method] || method.split('.').pop() || method,
        project,
        requests: 0,
        successRequests: 0,
        errorRequests: 0,
      };
    }
    methodMap[key].requests += count;
    if (isSuccess) {
      methodMap[key].successRequests += count;
    } else {
      methodMap[key].errorRequests += count;
    }
  }

  for (const m of Object.values(methodMap)) {
    methods.push(m);
  }
  methods.sort((a, b) => b.requests - a.requests);

  return { total, byProject, methods };
}

export async function GET(request: Request) {
  try {
    const { execSync } = require('child_process');
    const token = execSync('gcloud auth print-access-token', { encoding: 'utf-8' }).trim();

    const { searchParams } = new URL(request.url);
    const now = searchParams.get('to') ? new Date(searchParams.get('to')! + 'T23:59:59Z').toISOString() : new Date().toISOString();
    const thirtyDaysAgo = searchParams.get('from') ? new Date(searchParams.get('from')! + 'T00:00:00Z').toISOString() : new Date(Date.now() - 30 * 24 * 60 * 60 * 1000).toISOString();

    const results = [];
    let totalCost = 0;

    for (const svc of services) {
      const { total, byProject, methods } = await getDetailedUsage(token, svc.projectId, svc.serviceId, thirtyDaysAgo, now);

      const billable = Math.max(0, total - svc.freeTier);
      const cost = (billable / 1000) * svc.costPer1000;
      totalCost += cost;

      results.push({
        label: svc.label,
        requests: total,
        cost: parseFloat(cost.toFixed(4)),
        freeTier: svc.freeTier,
        byProject,
        methods,
      });
    }

    const mapsCredit = 200;
    const costBeforeCredit = totalCost;
    const costAfterCredit = Math.max(0, totalCost - mapsCredit);

    return NextResponse.json({
      services: results,
      costBeforeCredit: parseFloat(costBeforeCredit.toFixed(4)),
      costAfterCredit: parseFloat(costAfterCredit.toFixed(4)),
      mapsCredit,
      creditUsedPct: parseFloat(((costBeforeCredit / mapsCredit) * 100).toFixed(2)),
    });
  } catch {
    return NextResponse.json({ error: 'Failed to fetch Google Cloud usage' }, { status: 500 });
  }
}
