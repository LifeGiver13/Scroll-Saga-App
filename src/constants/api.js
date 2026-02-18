export const API_BASE_URL = 'https://lifegiver13.pythonanywhere.com';

export const API_ENDPOINTS = {
  novels: '/api/novels',
  login: '/api/login',
  register: '/register',
  novelDetails: (novelId, novelTitle) =>
    `/novel/${novelId}/${encodeURIComponent(novelTitle)}`,
  image: imageName => `/static/images/${imageName}`,
};

export const buildApiUrl = endpoint => `${API_BASE_URL}${endpoint}`;

export const buildImageUrl = imageName =>
  imageName ? buildApiUrl(API_ENDPOINTS.image(imageName)) : '';
