// app/api/replicate/route.js
import Replicate from "replicate";
import { NextResponse } from "next/server";

export const runtime = "nodejs";

const replicate = new Replicate({
  auth: process.env.API_KEY,
});

export async function POST(req) {
  try {
    const data = await req.formData();
    const file = data.get("file");
    const prompt = data.get("prompt") || "Make this Ghibli art style image";

    if (!file) {
      return NextResponse.json({ success: false, error: "No file uploaded" });
    }

    // Convert uploaded file to Buffer
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // 🧠 Run the model
    const output = await replicate.run("black-forest-labs/flux-kontext-pro", {
      input: {
        prompt,
        input_image: buffer,
        output_format: "jpg",
      },
    });

    // 🧩 Case 1: The model returns an array of URLs
    if (Array.isArray(output)) {
      console.log("🟢 Output URLs:", output);
      return NextResponse.json({ success: true, imageUrl: output[0] });
    }

    // 🧩 Case 2: The model returns a ReadableStream
    if (output instanceof ReadableStream) {
      console.log("ℹ️ Received ReadableStream — converting...");

      // Convert the ReadableStream into a buffer
      const reader = output.getReader();
      let chunks = [];
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        chunks.push(value);
      }
      const fullBuffer = Buffer.concat(chunks);

      // Encode image as base64 to send to frontend
      const base64Image = fullBuffer.toString("base64");
      const dataUrl = `data:image/jpeg;base64,${base64Image}`;

      console.log(output);
      console.log(base64Image);

      return NextResponse.json({
        success: true,
        imageUrl: dataUrl,
      });
    }

    // Fallback (unknown output type)
    console.log("⚠️ Unexpected output:", output);
    return NextResponse.json({ success: true, output });
  } catch (err) {
    console.error("❌ Replicate error:", err);
    return NextResponse.json({ success: false, error: err.message });
  }
}
