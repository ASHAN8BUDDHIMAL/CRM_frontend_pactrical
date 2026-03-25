import { Page } from '@playwright/test';

interface Note {
  _id: string;
  title: string;
  description?: string;
  status: string;
  image?: string;
  dueDate?: string | null;
}

const mockUser = {
  id: 'user-1',
  name: 'Test User',
  email: 'exam@example.com',
  token: 'mock-token',
};

export const mockAuthAndInitialNotes = async (page: Page, notes: Note[]) => {
  await page.route('**/api/auth/login', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: mockUser }),
    })
  );

  await page.route('**/api/auth/profile', (route) =>
    route.fulfill({
      status: 200,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: mockUser }),
    })
  );

  await page.route('**/api/notes', (route) => {
    if (route.request().method() === 'GET') {
      return route.fulfill({
        status: 200,
        contentType: 'application/json',
        body: JSON.stringify({ success: true, data: notes }),
      });
    }

    return route.fulfill({
      status: 201,
      contentType: 'application/json',
      body: JSON.stringify({ success: true, data: { _id: 'new-note-1', ...notes[0] } }),
    });
  });
};
