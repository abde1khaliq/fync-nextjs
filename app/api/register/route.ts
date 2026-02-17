import { createServerSupabaseClient } from "@/app/lib/supabase/server";
import { NextRequest, NextResponse } from "next/server";
import passwordHash from "password-hash";

export async function POST(req: NextRequest) {
  const supabase = createServerSupabaseClient();
  const body = await req.json();
  const { email, username, password, first_name, last_name } = body;
  const hashedPassword: string = passwordHash.generate(password);

  // Checking if user exists in the database
  const { data: userExists, error: selectError } = await supabase
    .from("users")
    .select("*")
    .eq("email", email)
    .single();

  if (selectError && selectError.code !== "PGRST116") {
    // PGRST116 means no row was found i just figured that out :)
    return NextResponse.json({ error: selectError.message }, { status: 500 });
  }

  if (userExists) {
    console.log("User Exists.");
    return NextResponse.json(
      { detail: "User already exists" },
      { status: 400 },
    );
  }

  // Inserting new user in the database
  const { data, error: insertError } = await supabase
    .from("users")
    .insert([
      {
        email,
        name: username,
        password: hashedPassword,
        first_name,
        last_name,
      },
    ])
    .select();

  if (insertError) {
    return NextResponse.json({ error: insertError.message }, { status: 500 });
  }

  return NextResponse.json({ user: data }, { status: 201 });
}
