export const FILTER_TYPES = {
  ALL: 'all' as const,
  ACTIVE: 'active' as const,
  COMPLETED: 'completed' as const,
} as const;

export const API_ENDPOINTS = {
  TODOS: '/api/todos',
  TODO_BY_ID: (id: string) => `/api/todos/${id}`,
  TOGGLE_TODO: (id: string) => `/api/todos/${id}/toggle`,
} as const;