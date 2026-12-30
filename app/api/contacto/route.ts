import { NextResponse } from "next/server";
import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

function escaparHtml(s: string) {
  return s
    .replaceAll("&", "&")
    .replaceAll("<", "<")
    .replaceAll(">", ">")
    .replaceAll('"', '"');
}

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const nombre = String(body?.nombre ?? "").trim();
    const mail = String(body?.mail ?? "").trim();
    const tel = String(body?.tel ?? "").trim();
    const msj = String(body?.msj ?? "").trim();

    if (!nombre || !/^\S+@\S+\.\S+$/.test(mail) || !msj) {
      return NextResponse.json({ error: "Datos inválidos." }, { status: 400 });
    }

    if (
      !process.env.RESEND_API_KEY ||
      !process.env.CONTACTO_PARA ||
      !process.env.CONTACTO_DESDE
    ) {
      return NextResponse.json(
        { error: "Falta configurar el envío en el servidor." },
        { status: 500 },
      );
    }

    const { error } = await resend.emails.send({
      from: process.env.CONTACTO_DESDE,
      to: process.env.CONTACTO_PARA,
      replyTo: mail,
      subject: `Consulta desde la web de ${nombre}`,
      text: `${msj}\n\nNombre: ${nombre}\nE-mail: ${mail}\nTel: ${tel || "-"}`,
      html: `
        <p>${escaparHtml(msj).replaceAll("\n", "<br>")}</p>
        <hr>
        <p><strong>Nombre:</strong> ${escaparHtml(nombre)}</p>
        <p><strong>E-mail:</strong> ${escaparHtml(mail)}</p>
        <p><strong>Teléfono:</strong> ${escaparHtml(tel || "-")}</p>
      `,
    });

    if (error) {
      console.error("Error Resend:", JSON.stringify(error));
      return NextResponse.json(
        { error: error.message, details: error },
        { status: 502 },
      );
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json(
      { error: "Error inesperado al enviar." },
      { status: 500 },
    );
  }
}
