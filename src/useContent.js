import { useState, useEffect, useCallback } from 'react';
import { defaultContent } from './content';

const API = '/api/content';
const STORAGE_KEY = 'hairsalon_content';

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && typeof data === 'object' && data.hero) return data;
    }
  } catch (_) {}
  return null;
}

function saveToStorage(content) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(content));
  } catch (_) {}
}

export function useContent() {
  const [content, setContent] = useState(defaultContent);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError(null);
    fetch(API)
      .then((res) => res.json().catch(() => null))
      .then((data) => {
        if (!cancelled && data && typeof data === 'object' && data.hero) {
          setContent(data);
        } else {
          const stored = loadFromStorage();
          if (stored) setContent(stored);
        }
      })
      .catch(() => {
        if (!cancelled) {
          const stored = loadFromStorage();
          if (stored) setContent(stored);
        }
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => { cancelled = true; };
  }, []);

  const saveContent = useCallback(async (pin, newContent) => {
    try {
      const res = await fetch(API, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ pin, content: newContent }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok) {
        setContent(newContent);
        saveToStorage(newContent);
        return;
      }
      if (res.status === 401) throw new Error('Wrong PIN');
      // 404 = API not deployed (e.g. local dev): save to localStorage
      if (res.status === 404) {
        saveToStorage(newContent);
        setContent(newContent);
        return;
      }
      throw new Error(data.error || res.statusText);
    } catch (err) {
      if (err.message === 'Wrong PIN') throw err;
      // Network error or no API: save to localStorage so Edit works without a backend
      saveToStorage(newContent);
      setContent(newContent);
    }
  }, []);

  return { content, setContent, saveContent, loading, error };
}
