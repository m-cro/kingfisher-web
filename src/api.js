import axios from 'axios';

// The same built bundle is served from multiple domains (e.g. kf.rthak.com and
// meows.ro) off one host. Map each serving domain to the API host it should use.
const API_HOSTS = {
  'kf.rthak.com': 'https://kingfisherapi.rthak.com',
  'meows.ro': 'https://api.meows.ro',
};

const DEFAULT_API_HOST = 'https://kingfisherapi.rthak.com';

function resolveBaseURL() {
  if (import.meta.env.VITE_API_URL) return import.meta.env.VITE_API_URL;
  if (import.meta.env.DEV) return '/v1';
  // Normalize a leading www. so www.meows.ro works without an extra entry.
  const hostname = (window.location.hostname || '').replace(/^www\./, '');
  const host = API_HOSTS[hostname] || DEFAULT_API_HOST;
  return `${host}/v1`;
}

const api = axios.create({
  baseURL: resolveBaseURL(),
  headers: {
    'Content-Type': 'application/json',
  },
});


export const getCourses = (params, options = {}) =>
  api.get('/courses', { params, signal: options.signal }).then(res => res.data);
export const getCourse = (id, options = {}) =>
  api.get(`/courses/${encodeURIComponent(id)}`, { signal: options.signal }).then(res => res.data);
export const getCourseGrades = (id, options = {}) =>
  api.get(`/courses/${encodeURIComponent(id)}/grades`, { signal: options.signal }).then(res => res.data);
export const getTerms = (options = {}) =>
  api.get('/terms', { signal: options.signal }).then(res => res.data);
export const getScheduledSections = (id, term, options = {}) =>
  api.get(`/courses/${encodeURIComponent(id)}/scheduled-sections`, { params: { term }, signal: options.signal }).then(res => res.data);
export const refreshCourseSections = (id, term, options = {}) =>
  api.post(`/courses/${encodeURIComponent(id)}/sections/refresh`, null, { params: { term }, signal: options.signal }).then(res => res.data);
export const getCourseRefreshStatus = (id, term, options = {}) =>
  api.get(`/courses/${encodeURIComponent(id)}/sections/refresh-status`, { params: { term }, signal: options.signal }).then(res => res.data);
export const getInstructors = (params, options = {}) =>
  api.get('/instructors', { params, signal: options.signal }).then(res => res.data);
export const getInstructor = (id, options = {}) =>
  api.get(`/instructors/${encodeURIComponent(id)}`, { signal: options.signal }).then(res => res.data);
export const exploreSubjects = (params, options = {}) =>
  api.get('/explore/subjects', { params, signal: options.signal }).then(res => res.data);
export const exploreCourses = (params, options = {}) =>
  api.get('/explore/courses', { params, signal: options.signal }).then(res => res.data);
export const exploreInstructors = (params, options = {}) =>
  api.get('/explore/instructors', { params, signal: options.signal }).then(res => res.data);
