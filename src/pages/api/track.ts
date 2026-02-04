import type { APIRoute } from 'astro';

interface TrackingEvent {
    date: string;
    time: string;
    location: string;
    status: string;
    description: string;
}

interface TrackingData {
    trackingNumber: string;
    status: string;
    origin: string;
    destination: string;
    estimatedDelivery: string;
    events: TrackingEvent[];
}

// Mock tracking database
const mockTrackingData: Record<string, TrackingData> = {
    'GT123456789': {
        trackingNumber: 'GT123456789',
        status: 'In Transit',
        origin: 'Los Angeles, CA',
        destination: 'New York, NY',
        estimatedDelivery: 'Feb 7, 2026',
        events: [
            {
                date: 'Feb 4, 2026',
                time: '14:30',
                location: 'Denver, CO',
                status: 'In Transit',
                description: 'Package arrived at distribution center'
            },
            {
                date: 'Feb 3, 2026',
                time: '09:15',
                location: 'Phoenix, AZ',
                status: 'In Transit',
                description: 'Package departed facility'
            },
            {
                date: 'Feb 2, 2026',
                time: '16:45',
                location: 'Los Angeles, CA',
                status: 'Shipped',
                description: 'Package picked up from sender'
            },
            {
                date: 'Feb 1, 2026',
                time: '10:00',
                location: 'Los Angeles, CA',
                status: 'Processing',
                description: 'Shipping label created'
            }
        ]
    },
    'GT987654321': {
        trackingNumber: 'GT987654321',
        status: 'Delivered',
        origin: 'Seattle, WA',
        destination: 'Miami, FL',
        estimatedDelivery: 'Feb 3, 2026',
        events: [
            {
                date: 'Feb 3, 2026',
                time: '11:23',
                location: 'Miami, FL',
                status: 'Delivered',
                description: 'Package delivered to recipient'
            },
            {
                date: 'Feb 3, 2026',
                time: '08:15',
                location: 'Miami, FL',
                status: 'Out for Delivery',
                description: 'Package out for delivery'
            },
            {
                date: 'Feb 2, 2026',
                time: '22:00',
                location: 'Miami, FL',
                status: 'Arrived',
                description: 'Package arrived at local facility'
            },
            {
                date: 'Feb 1, 2026',
                time: '06:30',
                location: 'Atlanta, GA',
                status: 'In Transit',
                description: 'Package in transit'
            },
            {
                date: 'Jan 31, 2026',
                time: '14:00',
                location: 'Seattle, WA',
                status: 'Shipped',
                description: 'Package shipped'
            }
        ]
    },
    'GT555555555': {
        trackingNumber: 'GT555555555',
        status: 'Out for Delivery',
        origin: 'Chicago, IL',
        destination: 'Boston, MA',
        estimatedDelivery: 'Feb 4, 2026',
        events: [
            {
                date: 'Feb 4, 2026',
                time: '07:45',
                location: 'Boston, MA',
                status: 'Out for Delivery',
                description: 'Package is out for delivery today'
            },
            {
                date: 'Feb 4, 2026',
                time: '05:30',
                location: 'Boston, MA',
                status: 'Processing',
                description: 'Package sorted at local facility'
            },
            {
                date: 'Feb 3, 2026',
                time: '20:15',
                location: 'Boston, MA',
                status: 'Arrived',
                description: 'Package arrived at destination city'
            },
            {
                date: 'Feb 2, 2026',
                time: '12:00',
                location: 'Chicago, IL',
                status: 'Shipped',
                description: 'Package shipped from origin'
            }
        ]
    }
};

export const GET: APIRoute = async ({ url }) => {
    const trackingNumber = url.searchParams.get('number')?.toUpperCase();

    if (!trackingNumber) {
        return new Response(JSON.stringify({ error: 'Please provide a tracking number' }), {
            status: 400,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    const trackingData = mockTrackingData[trackingNumber];

    if (!trackingData) {
        return new Response(JSON.stringify({
            error: `No tracking information found for "${trackingNumber}". Try one of our demo numbers: GT123456789, GT987654321, or GT555555555`
        }), {
            status: 404,
            headers: { 'Content-Type': 'application/json' }
        });
    }

    return new Response(JSON.stringify(trackingData), {
        status: 200,
        headers: { 'Content-Type': 'application/json' }
    });
};
