import { test, expect } from '@playwright/test';
import axios, { AxiosInstance } from 'axios';
import { Logger } from '../../utils/logger';

test.describe('API Tests', () => {
  let apiClient: AxiosInstance;
  const logger = new Logger();
  const baseURL = process.env.API_BASE_URL || 'https://api.example.com';

  test.beforeAll(() => {
    apiClient = axios.create({
      baseURL,
      timeout: parseInt(process.env.API_TIMEOUT || '30000'),
    });
  });

  test('API-001: should fetch users via API', async () => {
    await test.step('Make GET request to fetch users', async () => {
      try {
        const response = await apiClient.get('/users');
        expect(response.status).toBe(200);
        expect(Array.isArray(response.data)).toBeTruthy();
        logger.info(`Successfully fetched ${response.data.length} users`);
      } catch (error) {
        logger.error(`Failed to fetch users: ${error}`);
        throw error;
      }
    });
  });

  test('API-002: should fetch user by ID', async () => {
    const userId = 1;

    await test.step('Make GET request to fetch specific user', async () => {
      try {
        const response = await apiClient.get(`/users/${userId}`);
        expect(response.status).toBe(200);
        expect(response.data.id).toBe(userId);
        logger.info(`Successfully fetched user ${userId}`);
      } catch (error) {
        logger.error(`Failed to fetch user ${userId}: ${error}`);
        throw error;
      }
    });
  });

  test('API-003: should create a new user via API', async () => {
    const newUser = {
      email: `test-${Date.now()}@example.com`,
      firstName: 'Test',
      lastName: 'User',
      password: 'Password123!',
    };

    let createdUserId: number;

    await test.step('Make POST request to create user', async () => {
      try {
        const response = await apiClient.post('/users', newUser);
        expect(response.status).toBe(201);
        expect(response.data.id).toBeDefined();
        createdUserId = response.data.id;
        logger.info(`Successfully created user with ID ${createdUserId}`);
      } catch (error) {
        logger.error(`Failed to create user: ${error}`);
        throw error;
      }
    });

    await test.step('Verify created user can be fetched', async () => {
      try {
        const response = await apiClient.get(`/users/${createdUserId}`);
        expect(response.status).toBe(200);
        expect(response.data.email).toBe(newUser.email);
        logger.info('Successfully verified created user');
      } catch (error) {
        logger.error(`Failed to verify created user: ${error}`);
        throw error;
      }
    });
  });

  test('API-004: should update user via API', async () => {
    const userId = 1;
    const updatedData = { firstName: 'Updated', lastName: 'User' };

    await test.step('Make PUT request to update user', async () => {
      try {
        const response = await apiClient.put(`/users/${userId}`, updatedData);
        expect(response.status).toBe(200);
        expect(response.data.firstName).toBe('Updated');
        logger.info(`Successfully updated user ${userId}`);
      } catch (error) {
        logger.error(`Failed to update user ${userId}: ${error}`);
        throw error;
      }
    });
  });

  test('API-005: should delete user via API', async () => {
    const userId = 1;

    await test.step('Make DELETE request to delete user', async () => {
      try {
        const response = await apiClient.delete(`/users/${userId}`);
        expect([200, 204]).toContain(response.status);
        logger.info(`Successfully deleted user ${userId}`);
      } catch (error) {
        logger.error(`Failed to delete user ${userId}: ${error}`);
        throw error;
      }
    });
  });

  test('API-006: should handle API errors gracefully', async () => {
    await test.step('Make request to non-existent endpoint', async () => {
      try {
        await apiClient.get('/non-existent-endpoint');
      } catch (error: any) {
        expect(error.response.status).toBe(404);
        logger.info('Successfully handled 404 error');
      }
    });
  });

  test('API-007: should handle authentication errors', async () => {
    const unauthorizedClient = axios.create({
      baseURL,
      headers: { Authorization: 'Bearer invalid-token' },
    });

    await test.step('Make authenticated request with invalid token', async () => {
      try {
        await unauthorizedClient.get('/protected-endpoint');
      } catch (error: any) {
        expect(error.response.status).toBe(401);
        logger.info('Successfully handled 401 error');
      }
    });
  });
});