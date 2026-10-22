#!/usr/bin/env node
/**
 * Test Partiful API using token.json
 * Fetches events using the access token and refresh token from token.json
 */

require('dotenv').config();
const fs = require('fs');
const crypto = require('crypto');

const API_BASE = 'https://api.partiful.com';
const TOKEN_URL = 'https://securetoken.googleapis.com/v1/token';
const API_KEY = eyJhbGciOiJSUzI1NiIsImtpZCI6IjE2ZWUwMzFlODZhM2YwZmNkOWI2ZDcwMDJiMDJiMDg2ZDJmNTVkZTQiLCJ0eXAiOiJKV1QifQ.eyJwaWN0dXJlIjoiaHR0cHM6Ly9maXJlYmFzZXN0b3JhZ2UuZ29vZ2xlYXBpcy5jb20vdjAvYi9nZXRwYXJ0aWZ1bC5hcHBzcG90LmNvbS9vL3VzZXIlMkYzMnI0TmlhdXNGYk1qSnM3YU1lVVlkUTZMZmIyJTJGcHJvZmlsZUltYWdlcyUyRmNiMmViM2U3LTU2OTMtNDc5Yi1iND9hbHQ9bWVkaWEmdG9rZW49N2VkOTM0NzMtOTFmYS00YTMzLTgwMjYtNDhkNTg3Zjk3ZDg1IiwiaXNzIjoiaHR0cHM6Ly9zZWN1cmV0b2tlbi5nb29nbGUuY29tL2dldHBhcnRpZnVsIiwiYXVkIjoiZ2V0cGFydGlmdWwiLCJhdXRoX3RpbWUiOjE3NjgyNDQzNDksInVzZXJfaWQiOiIzMnI0TmlhdXNGYk1qSnM3YU1lVVlkUTZMZmIyIiwic3ViIjoiMzJyNE5pYXVzRmJNakpzN2FNZVVZZFE2TGZiMiIsImlhdCI6MTc4NTI3NjgzOCwiZXhwIjoxNzg1MjgwNDM4LCJwaG9uZV9udW1iZXIiOiIrMTQxMDc1ODc1MjkiLCJmaXJlYmFzZSI6eyJpZGVudGl0aWVzIjp7InBob25lIjpbIisxNDEwNzU4NzUyOSJdfSwic2lnbl9pbl9wcm92aWRlciI6ImN1c3RvbSJ9fQ.itqrHPXcYfVkyOaiOOnUAyLHZRhBTjx-2gF0k5E0w_vDfw0sXTc3OKB8tFLeN1YDfSse5tVlgv9L71HYBmCkfDkQfZJkwWSmrtQjBpZiHUtbsPpkNH-Ucg7R9hdYkQ1Ux0s0tQCOv7i1k-1NZr9_7zmdBEJaqgjLe6bEOGZtPqW1AmSW7_cHvnkL7wFP39jnGxS78_bAm_OOQj1q2Vdhqj3f-3SNy03NIvbH3qE5gAy3Or6HA7P9k-dIYhTzG0_IxN4DlZJGeTTUfAii4VX9M4uIjSi4eFQjX-uo-vHj0xc_2RAjwrZWHf7DG3lfyHz1X-e0PKkgGJeNXBhCmrJAdA";

// Load token from token.json
const tokenData = JSON.parse(fs.readFileSync('token.json', 'utf8'));
console.log('📄 Loaded token.json');

// Decode JWT to get userId
function decodeJWT(token) {
  const parts = token.split('.');
  if (parts.length !== 3) throw new Error('Invalid JWT format');
  const payload = JSON.parse(Buffer.from(parts[1], 'base64').toString('utf8'));
  return payload;
}

const payload = decodeJWT(tokenData.accessToken);
const userId = payload.user_id;
console.log(`👤 User ID: ${userId}`);

// Check if token is expired
const now = Date.now();
const isExpired = tokenData.expirationTime < now;
console.log(`⏰ Token expiration: ${new Date(tokenData.expirationTime).toLocaleString()}`);
console.log(`   Status: ${isExpired ? '❌ EXPIRED' : '✅ VALID'}`);

async function refreshToken() {
  console.log(`\n🔄 Refreshing token…`);
  const res = await fetch(`${TOKEN_URL}?key=${API_KEY}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
      'Referer': 'https://partiful.com/',
    },
    body: `grant_type=refresh_token&refresh_token=${tokenData.refreshToken}`,
  });

  const data = await res.json();
  if (data.error) throw new Error(`Token refresh failed: ${data.error.message || data.error}`);

  const newTokenData = {
    accessToken: data.id_token,
    expirationTime: Date.now() + parseInt(data.expires_in, 10) * 1000,
    refreshToken: tokenData.refreshToken,
  };

  fs.writeFileSync('token.json', JSON.stringify(newTokenData, null, 2));
  console.log(`✅ Token refreshed and saved to token.json`);
  return newTokenData.accessToken;
}

function makeDeviceId() {
  return crypto.randomBytes(12).toString('base64').replace(/[+/=]/g, '');
}

function wrap(userId, params = {}) {
  return {
    data: {
      params,
      amplitudeSessionId: Date.now(),
      userId,
      amplitudeDeviceId: makeDeviceId(),
    },
  };
}

async function partifulPost(endpoint, token) {
  const res = await fetch(`${API_BASE}${endpoint}`, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${token}`,
      'Content-Type': 'application/json',
      Accept: 'application/json, text/plain, */*',
      Origin: 'https://partiful.com',
      Referer: 'https://partiful.com/',
    },
    body: JSON.stringify(wrap(userId, {})),
  });

  const text = await res.text();
  if (!res.ok) throw new Error(`${endpoint} → HTTP ${res.status}: ${text}`);
  return text ? JSON.parse(text) : {};
}

async function main() {
  try {
    let token = tokenData.accessToken;

    // Refresh token if expired
    if (isExpired) {
      token = await refreshToken();
    }

    // Fetch events
    console.log(`\n📅 Fetching upcoming events…\n`);
    const data = await partifulPost('/getMyUpcomingEventsForHomePage', token);
    const events = data?.result?.data?.upcomingEvents || data?.result?.data?.events || [];

    if (!events.length) {
      console.log('No upcoming events found.');
      return;
    }

    console.log(`✅ Found ${events.length} event(s):\n`);
    events.forEach(ev => {
      const start = ev.startDate ? new Date(ev.startDate).toLocaleString() : 'TBD';
      const isOwner = (ev.ownerIds || []).includes(userId);
      console.log(`${isOwner ? '★' : '·'} ${ev.title}`);
      console.log(`  Date:  ${start}`);
      console.log(`  ID:    ${ev.id}`);
      console.log(`  URL:   https://partiful.com/e/${ev.id}`);
      console.log(`  Going: ${ev.guestStatusCounts?.GOING ?? '?'}`);
      console.log();
    });
  } catch (err) {
    console.error('❌ Error:', err.message);
    process.exit(1);
  }
}

main();
