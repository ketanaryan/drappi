import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Shop from "@/models/Shop";

export async function GET(_request: Request) {
    const session = await getServerSession(authOptions);
    if (!session || !session.user) {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    const user = session.user as typeof session.user & { role?: string; id?: string };
    if (user.role !== 'vendor') {
        return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
    }
    
    try {
        await dbConnect();

        const shop = await Shop.findOne({ owner: user.id });
        if (!shop) {
            return NextResponse.json({ error: 'Shop not found' }, { status: 404 });
        }
        return NextResponse.json(shop);
    } catch (_error) {
        return NextResponse.json({ error: 'Server error' }, { status: 500 });
    }
}