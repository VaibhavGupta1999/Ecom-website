import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

// Get products
export async function GET() {
    try {
        // In production, this would fetch from a database
        // For now, we read from the JSON file
        const filePath = path.join(process.cwd(), 'src/data/products.json');
        const fileContents = fs.readFileSync(filePath, 'utf8');
        const data = JSON.parse(fileContents);

        return NextResponse.json(data.products);
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to fetch products' },
            { status: 500 }
        );
    }
}

// Add new product (placeholder for future implementation)
export async function POST(request) {
    try {
        const body = await request.json();

        // Validate required fields
        if (!body.name || !body.price) {
            return NextResponse.json(
                { error: 'Name and price are required' },
                { status: 400 }
            );
        }

        // In production, save to database
        // For now, return success with the new product
        const newProduct = {
            id: Date.now().toString(),
            ...body,
            createdAt: new Date().toISOString(),
        };

        return NextResponse.json(newProduct, { status: 201 });
    } catch (error) {
        return NextResponse.json(
            { error: 'Failed to create product' },
            { status: 500 }
        );
    }
}
