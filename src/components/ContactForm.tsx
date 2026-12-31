import { useEffect, useRef, useState, type SubmitEvent } from "react";
import { buttonStyles } from "@/lib/buttons";

const ENDPOINT = "https://formspree.io/f/xldjygzv";

const fields = [
  { name: "name", label: "Nombre", type: "text", autoComplete: "name", placeholder: "Tu nombre" },
  { name: "email", label: "Correo", type: "email", autoComplete: "email", placeholder: "tu@correo.com" },
  { name: "subject", label: "Asunto", type: "text", autoComplete: "off", placeholder: "Asunto del mensaje" },
  { name: "message", label: "Mensaje", type: "textarea", autoComplete: "off", placeholder: "Escribe tu mensaje aquí..." },
] as const;

type FieldName = (typeof fields)[number]["name"];
type Errors = Partial<Record<FieldName, string>>;
type Status = "idle" | "sending" | "sent" | "failed";

function validate(data: FormData): Errors {
  const value = (name: FieldName) => String(data.get(name) ?? "").trim();
  const errors: Errors = {};

  if (!value("name")) errors.name = "Escribe tu nombre";
  if (!value("email")) errors.email = "Escribe tu correo";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value("email"))) errors.email = "El correo no es válido";
  if (!value("subject")) errors.subject = "Escribe un asunto";
  if (!value("message")) errors.message = "Escribe tu mensaje";
  else if (value("message").length < 10) errors.message = "El mensaje debe tener al menos 10 caracteres";

  return errors;
}

const inputClass =
  "w-full rounded-md border bg-white px-3 py-2 text-base text-slate-900 placeholder:text-slate-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-500 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-400";

export default function ContactForm({ email }: { email: string }) {
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<Errors>({});
  const [hydrated, setHydrated] = useState(false);
  const sentMessage = useRef<HTMLDivElement>(null);

  // Hasta que React toma el control, el navegador valida y envía el formulario.
  useEffect(() => setHydrated(true), []);

  useEffect(() => {
    if (status === "sent") sentMessage.current?.focus();
  }, [status]);

  async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const found = validate(data);
    setErrors(found);

    const firstInvalid = fields.find(({ name }) => found[name]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid.name}"]`)?.focus();
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(ENDPOINT, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      setStatus(response.ok ? "sent" : "failed");
    } catch {
      setStatus("failed");
    }
  }

  if (status === "sent") {
    return (
      <div
        ref={sentMessage}
        tabIndex={-1}
        role="status"
        className="rounded-lg border border-green-300 bg-green-50 p-6 text-center dark:border-green-700 dark:bg-green-950"
      >
        <p className="mb-2 text-xl font-bold text-green-800 dark:text-green-300">¡Mensaje enviado!</p>
        <p className="mb-5">Gracias por escribirme. Te responderé lo antes posible.</p>
        <button type="button" className={`${buttonStyles.outline} cursor-pointer`} onClick={() => setStatus("idle")}>
          Enviar otro mensaje
        </button>
      </div>
    );
  }

  return (
    <form action={ENDPOINT} method="POST" noValidate={hydrated} onSubmit={handleSubmit} className="space-y-4">
      {fields.map(({ name, label, type, ...rest }) => {
        const error = errors[name];
        const props = {
          ...rest,
          id: `contact-${name}`,
          name,
          required: true,
          "aria-invalid": Boolean(error),
          "aria-describedby": error ? `contact-${name}-error` : undefined,
          className: `${inputClass} ${error ? "border-red-600 dark:border-red-400" : "border-slate-400 dark:border-slate-600"}`,
        };

        return (
          <div key={name}>
            <label htmlFor={props.id} className="mb-1 block text-sm font-medium">
              {label}
            </label>
            {type === "textarea" ? <textarea {...props} rows={5} /> : <input {...props} type={type} />}
            {error && (
              <p id={`contact-${name}-error`} className="mt-1 text-sm text-red-700 dark:text-red-400">
                {error}
              </p>
            )}
          </div>
        );
      })}

      {/* Trampa para bots: Formspree descarta el envío si este campo trae texto. */}
      <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      {status === "failed" && (
        <p role="alert" className="text-sm text-red-700 dark:text-red-400">
          No se pudo enviar el mensaje. Inténtalo de nuevo o escríbeme a {email}.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className={`${buttonStyles.primary} w-full cursor-pointer disabled:cursor-wait disabled:opacity-60`}
      >
        {status === "sending" ? "Enviando..." : "Enviar mensaje"}
      </button>
    </form>
  );
}
