import { NextRequest,NextResponse } from "next/server";
export async function GET(req:NextRequest){
    return NextResponse.json({
        "name":"harkirat",
        "email":"alskdjf@gmail.com",
    });
}
export async function POST(req:NextRequest){
    const data =await req.json();
    console.log(data);
}