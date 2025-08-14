// src/pages/api/peticion.ts
import type { APIContext } from "astro";

export async function POST({ request }: APIContext) {
  const data = await request.formData();
  const nombre = data.get("nombre");
  const peticion = data.get("peticion");

  console.log("📨 Nueva petición:", { nombre, peticion });

  return new Response("Petición recibida", {
    status: 200,
    headers: {
      "Content-Type": "text/plain"
    }
  });
}
