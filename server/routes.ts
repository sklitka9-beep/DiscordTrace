import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { scanResponseSchema } from "@shared/schema";

// Fake data generators
function generateFakeIP(): string {
  return `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
}

function generateLocationData() {
  const locations = [
    { country: 'US', region: 'California', city: 'Los Angeles', zip: '90210', lat: '34.0522', lng: '-118.2437', tz: 'America/Los_Angeles' },
    { country: 'US', region: 'New York', city: 'New York', zip: '10001', lat: '40.7128', lng: '-74.0060', tz: 'America/New_York' },
    { country: 'UK', region: 'England', city: 'London', zip: 'SW1A 1AA', lat: '51.5074', lng: '-0.1278', tz: 'Europe/London' },
    { country: 'DE', region: 'Berlin', city: 'Berlin', zip: '10115', lat: '52.5200', lng: '13.4050', tz: 'Europe/Berlin' },
    { country: 'CA', region: 'Ontario', city: 'Toronto', zip: 'M5H 2N2', lat: '43.6532', lng: '-79.3832', tz: 'America/Toronto' },
    { country: 'AU', region: 'New South Wales', city: 'Sydney', zip: '2000', lat: '-33.8688', lng: '151.2093', tz: 'Australia/Sydney' },
    { country: 'JP', region: 'Tokyo', city: 'Tokyo', zip: '100-0001', lat: '35.6762', lng: '139.6503', tz: 'Asia/Tokyo' },
    { country: 'FR', region: 'Île-de-France', city: 'Paris', zip: '75001', lat: '48.8566', lng: '2.3522', tz: 'Europe/Paris' }
  ];
  return locations[Math.floor(Math.random() * locations.length)];
}

function generateISPData() {
  const isps = [
    'Comcast Corporation', 
    'Verizon Communications', 
    'AT&T Inc.', 
    'Charter Communications', 
    'Cox Communications',
    'CenturyLink',
    'Frontier Communications',
    'Optimum',
    'Xfinity',
    'Spectrum'
  ];
  const connectionTypes = ['Cable/DSL', 'Fiber', 'Satellite', 'Mobile', 'Cable', 'DSL'];
  return {
    isp: isps[Math.floor(Math.random() * isps.length)],
    connectionType: connectionTypes[Math.floor(Math.random() * connectionTypes.length)]
  };
}

async function fetchDiscordUser(query: string) {
  // Try to fetch real Discord user info
  // Note: This would require a Discord bot token in production
  const discordToken = process.env.DISCORD_BOT_TOKEN || process.env.DISCORD_TOKEN;
  
  if (discordToken) {
    try {
      // Try to fetch user by ID first (if query is numeric)
      let url = '';
      if (/^\d+$/.test(query)) {
        url = `https://discord.com/api/v10/users/${query}`;
      } else {
        // For username lookup, we'd need to use search endpoints or guild member lists
        // This is more complex and requires additional permissions
        throw new Error('Username lookup requires additional setup');
      }

      const response = await fetch(url, {
        headers: {
          'Authorization': `Bot ${discordToken}`,
          'Content-Type': 'application/json'
        }
      });

      if (response.ok) {
        const userData = await response.json();
        return {
          username: userData.username || query,
          displayName: userData.global_name || userData.display_name || userData.username || query,
          id: userData.id || Math.floor(Math.random() * 1000000000000000000).toString(),
          avatar: userData.avatar ? `https://cdn.discordapp.com/avatars/${userData.id}/${userData.avatar}.png?size=128` : undefined,
          createdAt: userData.id ? new Date(Number((BigInt(userData.id) >> BigInt(22)) + BigInt(1420070400000))).toISOString().split('T')[0] : '2020-01-01'
        };
      }
    } catch (error) {
      console.log('Discord API fetch failed, using mock data:', error);
    }
  }

  // Fallback to mock data
  const mockProfiles: Record<string, any> = {
    'john_doe': {
      username: 'john_doe',
      displayName: 'John Doe',
      id: '123456789012345678',
      avatar: undefined,
      createdAt: '2020-03-15'
    },
    'gaming_pro': {
      username: 'gaming_pro',
      displayName: 'ProGamer2024',
      id: '987654321098765432',
      avatar: undefined,
      createdAt: '2019-11-22'
    },
    'test': {
      username: 'test',
      displayName: 'Test User',
      id: '111111111111111111',
      avatar: undefined,
      createdAt: '2021-01-01'
    }
  };

  // Check if it's a known mock profile
  const lowerQuery = query.toLowerCase();
  if (mockProfiles[lowerQuery]) {
    return mockProfiles[lowerQuery];
  }

  // Generate random profile for unknown queries
  return {
    username: query,
    displayName: query.charAt(0).toUpperCase() + query.slice(1),
    id: Math.floor(Math.random() * 1000000000000000000).toString(),
    avatar: undefined,
    createdAt: '2020-' + String(Math.floor(Math.random() * 12) + 1).padStart(2, '0') + '-' + String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')
  };
}

export async function registerRoutes(app: Express): Promise<Server> {
  const httpServer = createServer(app);

  // Discord IP scan endpoint
  app.get("/api/scan/:query", async (req, res) => {
    try {
      const query = req.params.query;
      
      if (!query || query.trim().length === 0) {
        return res.status(400).json({ error: "Query parameter is required" });
      }

      // Fetch Discord profile (real or mock)
      const profile = await fetchDiscordUser(query.trim());
      
      // Generate fake network and location data
      const fakeIP = generateFakeIP();
      const locationData = generateLocationData();
      const ispData = generateISPData();

      const result = {
        profile,
        networkInfo: {
          ipAddress: fakeIP,
          isp: ispData.isp,
          connectionType: ispData.connectionType,
          proxy: "Not Detected"
        },
        location: {
          country: locationData.country,
          region: locationData.region,
          city: locationData.city,
          zip: locationData.zip,
          latitude: locationData.lat,
          longitude: locationData.lng,
          timezone: locationData.tz,
          accuracy: Math.floor(Math.random() * 20 + 80) + "%"
        },
        lastScan: new Date().toLocaleString('en-US', {
          year: 'numeric',
          month: '2-digit',
          day: '2-digit',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: false
        }).replace(',', '')
      };

      // Validate response against schema
      const validatedResult = scanResponseSchema.parse(result);
      
      res.json(validatedResult);
    } catch (error) {
      console.error('Scan error:', error);
      res.status(500).json({ error: "Failed to perform scan" });
    }
  });

  return httpServer;
}
