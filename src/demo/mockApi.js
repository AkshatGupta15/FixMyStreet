// Demo mode: answers the app's API calls in the browser, so the frontend can be
// hosted as a static site (GitHub Pages) without the Go backend.
// Enabled only when the app is built with VITE_DEMO=true.
import axios, { AxiosError } from "axios";

const STORE_KEY = "fms-demo-complaints";
const DEMO_USER_ID = "demo-user";
const img = (n) => `${import.meta.env.BASE_URL}demo/${n}.jpg`;

// The same sample complaints as scripts/submit_complaints.sh.
const SEED = [
  ["Road Issues", "A large pothole on the main road causing traffic issues.", "Greenfield", "MG Road", 28.6139, 77.209, "Dangerous Pothole Near Bus Stop", 1, "Pending"],
  ["Street Lighting", "The streetlight near the main market has been broken for weeks, making the area unsafe at night.", "Springfield", "High Street", 40.7128, -74.006, "Dark Streets Due to Broken Light", 4, "In Progress"],
  ["Waste Management", "The garbage bin near the school is overflowing, causing a foul smell and attracting stray animals.", "Oakwood", "Elm Street", 34.0522, -118.2437, "Overflowing Trash Bin Needs Immediate Attention", 5, "Resolved"],
  ["Water Supply", "A major water pipeline is leaking near the community center, wasting thousands of liters of water daily.", "Riverdale", "Park Avenue", 35.6895, 139.6917, "Severe Water Leakage Near Community Center", 6, "In Progress"],
  ["Environmental Concerns", "A large tree has fallen across the road, blocking traffic and causing inconvenience to commuters.", "Maplewood", "Birch Lane", 51.5074, -0.1278, "Fallen Tree Blocking Main Road", 7, "Resolved"],
  ["Public Safety", "An uncovered manhole near the bus station is a safety hazard for pedestrians and vehicles.", "Downtown", "Main Street", 41.8781, -87.6298, "Uncovered Manhole Poses Danger", 9, "Pending"],
  ["Road Issues", "The traffic light at the busy intersection is not working, causing traffic jams and accidents.", "Westwood", "Cross Junction", 48.8566, 2.3522, "Faulty Traffic Signal at Junction", 10, "Pending"],
  ["Public Safety", "A public bench in the park is broken, making it unsafe for visitors, especially the elderly.", "Sunnyvale", "Garden Street", 52.52, 13.405, "Damaged Public Bench Needs Replacement", 11, "Closed"],
  ["Environmental Concerns", "People are illegally dumping construction debris near the lake, harming the environment.", "Lakeview", "Shore Road", 45.4215, -75.6972, "Illegal Waste Dumping Polluting the Area", 12, "In Progress"],
  ["Waste Management", "Sewage water is overflowing onto the street, causing a bad odor and health risks.", "Brookside", "Riverside Drive", 19.076, 72.8777, "Sewage Overflow Creating Unhygienic Conditions", 13, "Pending"],
  ["Other", "Walls of the railway station are covered in graffiti, making the area look unpleasant.", "Metropolis", "Station Road", 40.4168, -3.7038, "Public Property Defaced with Graffiti", 14, "Resolved"],
  ["Public Safety", "An abandoned car has been left on the roadside for months, blocking parking space.", "Sunset Park", "5th Avenue", 34.6937, 135.5023, "Abandoned Car Blocking Traffic Flow", 15, "Closed"],
  ["Public Transport", "The roof of the bus stop shelter is broken, leaving passengers exposed to rain and sun.", "Silverwood", "Transit Lane", 55.7558, 37.6173, "Bus Stop Shelter in Need of Repair", 16, "Pending"],
  ["Environmental Concerns", "The sidewalks are overgrown with bushes, making it difficult for pedestrians to walk safely.", "Evergreen", "Oak Street", 37.7749, -122.4194, "Overgrown Sidewalks Need Maintenance", 17, "In Progress"],
  ["Water Supply", "Water is accumulating on the roadside due to poor drainage, creating a mosquito breeding ground.", "Hilltown", "Main Road", 32.7767, -96.797, "Stagnant Water Creating Mosquito Problems", 18, "Pending"],
  ["Electricity", "An electric pole is leaning dangerously, posing a serious risk of falling.", "Suburbia", "Power Line Street", 29.7604, -95.3698, "Leaning Electric Pole Needs Immediate Attention", 19, "Resolved"],
];

function seed() {
  const start = Date.UTC(2025, 1, 20);
  return SEED.map(([category, description, village, street, lat, lng, title, image, status], i) => {
    const reportedAt = new Date(start + i * 26 * 3600 * 1000).toISOString();
    return {
      id: `demo-${i + 1}`,
      title,
      // Every second complaint belongs to the demo citizen account.
      userId: i % 2 === 0 ? DEMO_USER_ID : `citizen-${i}`,
      category,
      description,
      location: { lat, lng },
      imageUrl: img(image),
      status,
      village,
      street,
      reportedAt,
      updatedAt: reportedAt,
    };
  });
}

function load() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORE_KEY));
    if (Array.isArray(saved)) return saved;
  } catch {
    // fall through to a fresh seed
  }
  const fresh = seed();
  save(fresh);
  return fresh;
}

function save(complaints) {
  localStorage.setItem(STORE_KEY, JSON.stringify(complaints));
}

function currentUser() {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
}

function countBy(list, key) {
  return list.reduce((acc, c) => {
    const k = c[key] || "Unknown";
    acc[k] = (acc[k] || 0) + 1;
    return acc;
  }, {});
}

// Shrinks an uploaded photo so it fits in localStorage.
function toSmallDataUrl(file) {
  return new Promise((resolve) => {
    if (!(file instanceof Blob)) return resolve(img(1));
    const url = URL.createObjectURL(file);
    const image = new Image();
    image.onload = () => {
      const scale = Math.min(1, 480 / image.width);
      const canvas = document.createElement("canvas");
      canvas.width = Math.round(image.width * scale);
      canvas.height = Math.round(image.height * scale);
      canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
      URL.revokeObjectURL(url);
      resolve(canvas.toDataURL("image/jpeg", 0.7));
    };
    image.onerror = () => resolve(url);
    image.src = url;
  });
}

function parseBody(data) {
  if (!data) return {};
  if (typeof FormData !== "undefined" && data instanceof FormData) return Object.fromEntries(data.entries());
  if (typeof data === "string") {
    try {
      return JSON.parse(data);
    } catch {
      return {};
    }
  }
  return data;
}

function reply(config, status, data) {
  const response = { data, status, statusText: String(status), headers: {}, config, request: {} };
  if (status >= 400) {
    throw new AxiosError(`Request failed with status code ${status}`, String(status), config, {}, response);
  }
  return response;
}

async function handle(config) {
  const method = (config.method || "get").toLowerCase();
  const path = new URL(config.url, "http://demo.local").pathname;
  const body = parseBody(config.data);
  await new Promise((r) => setTimeout(r, 250)); // feel like a network call

  if (method === "post" && path.endsWith("/api/auth/login")) {
    if (!body.email || !body.password) return reply(config, 401, { error: "Invalid credentials" });
    const isAdmin = body.email.toLowerCase().startsWith("admin");
    const user = {
      userId: isAdmin ? "demo-admin" : DEMO_USER_ID,
      email: body.email,
      name: isAdmin ? "Demo Admin" : "Demo Citizen",
      role: isAdmin ? "admin" : "user",
    };
    return reply(config, 200, { token: "demo-token", user });
  }

  if (method === "post" && path.endsWith("/api/auth/signup")) {
    return reply(config, 201, { message: "Account created. Sign in to continue." });
  }

  if (method === "get" && path.endsWith("/api/complaints/all")) {
    const user = currentUser();
    const all = load();
    return reply(config, 200, user.role === "admin" ? all : all.filter((c) => c.userId === user.userId));
  }

  if (method === "post" && path.endsWith("/api/complaints/create")) {
    const now = new Date().toISOString();
    const complaint = {
      id: `demo-${Date.now()}`,
      title: body.title,
      userId: currentUser().userId || DEMO_USER_ID,
      category: body.category,
      description: body.description,
      location: { lat: parseFloat(body.lat) || 0, lng: parseFloat(body.lng) || 0 },
      imageUrl: await toSmallDataUrl(body.image),
      status: "Pending",
      village: body.village,
      street: body.street,
      reportedAt: now,
      updatedAt: now,
    };
    save([complaint, ...load()]);
    return reply(config, 201, complaint);
  }

  const one = path.match(/\/api\/complaints\/([^/]+)$/);
  if (one && method === "put") {
    const all = load();
    const i = all.findIndex((c) => c.id === one[1]);
    if (i === -1) return reply(config, 404, { error: "Complaint not found" });
    const { lat, lng, ...fields } = body;
    delete fields.userID; // sent by the admin view; not part of the stored complaint
    all[i] = {
      ...all[i],
      ...fields,
      location: { lat: parseFloat(lat ?? all[i].location.lat), lng: parseFloat(lng ?? all[i].location.lng) },
      updatedAt: new Date().toISOString(),
    };
    save(all);
    return reply(config, 200, all[i]);
  }
  if (one && method === "delete") {
    save(load().filter((c) => c.id !== one[1]));
    return reply(config, 200, { message: "Complaint deleted" });
  }

  if (method === "get" && /GetStats/i.test(path)) {
    const all = load();
    return reply(config, 200, {
      total_complaints: all.length,
      complaints_by_status: countBy(all, "status"),
      complaints_by_category: countBy(all, "category"),
      complaints_by_village: countBy(all, "village"),
      all_complaints: all,
    });
  }

  return reply(config, 404, { error: `No demo handler for ${method.toUpperCase()} ${path}` });
}

export function installDemoApi() {
  axios.defaults.adapter = handle;
}

export function resetDemoData() {
  localStorage.removeItem(STORE_KEY);
}
