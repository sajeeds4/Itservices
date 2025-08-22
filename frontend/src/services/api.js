import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_STRAPI_URL || 'http://localhost:1337/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const apiService = {
  // Global Settings
  async getGlobalSettings() {
    try {
      const response = await api.get('/global-setting?populate=*');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching global settings:', error);
      throw error;
    }
  },

  // Services
  async getServices() {
    try {
      const response = await api.get('/services?populate=*');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching services:', error);
      throw error;
    }
  },

  async getService(slug) {
    try {
      const response = await api.get(`/services?filters[slug][$eq]=${slug}&populate=*`);
      return response.data.data[0];
    } catch (error) {
      console.error('Error fetching service:', error);
      throw error;
    }
  },

  // Industries
  async getIndustries() {
    try {
      const response = await api.get('/industries?populate=*');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching industries:', error);
      throw error;
    }
  },

  async getIndustry(slug) {
    try {
      const response = await api.get(`/industries?filters[slug][$eq]=${slug}&populate=*`);
      return response.data.data[0];
    } catch (error) {
      console.error('Error fetching industry:', error);
      throw error;
    }
  },

  // Case Studies
  async getCaseStudies() {
    try {
      const response = await api.get('/case-studies?populate=*');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching case studies:', error);
      throw error;
    }
  },

  async getCaseStudy(slug) {
    try {
      const response = await api.get(`/case-studies?filters[slug][$eq]=${slug}&populate=*`);
      return response.data.data[0];
    } catch (error) {
      console.error('Error fetching case study:', error);
      throw error;
    }
  },

  // Blog Posts
  async getBlogPosts() {
    try {
      const response = await api.get('/blog-posts?populate=*&sort=publishedAt:desc');
      return response.data.data;
    } catch (error) {
      console.error('Error fetching blog posts:', error);
      throw error;
    }
  },

  async getBlogPost(slug) {
    try {
      const response = await api.get(`/blog-posts?filters[slug][$eq]=${slug}&populate=*`);
      return response.data.data[0];
    } catch (error) {
      console.error('Error fetching blog post:', error);
      throw error;
    }
  },

  // Contact Messages
  async submitContactMessage(data) {
    try {
      const response = await api.post('/contact-messages', { data });
      return response.data;
    } catch (error) {
      console.error('Error submitting contact message:', error);
      throw error;
    }
  },
};
