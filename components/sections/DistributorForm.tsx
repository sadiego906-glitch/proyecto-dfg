"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, AlertCircle } from "lucide-react";
import Button from "@/components/ui/Button";
import SectionLabel from "@/components/shared/SectionLabel";
import { COMPATIBLE_BRANDS } from "@/lib/mock-data";

const schema = z.object({
  nombre: z.string().min(2, "Nombre requerido"),
  empresa: z.string().min(2, "Empresa requerida"),
  pais: z.string().min(1, "País requerido"),
  ciudad: z.string().min(2, "Ciudad requerida"),
  telefono: z.string().min(7, "Teléfono requerido"),
  email: z
    .string()
    .email("Email inválido")
    .refine(
      (v) => !/(gmail|hotmail|yahoo|outlook)\./i.test(v),
      "Por favor usa un email corporativo"
    ),
  marcas: z.array(z.string()).optional(),
  mensaje: z.string().optional(),
  privacidad: z
    .boolean()
    .refine((v) => v === true, "Debes aceptar la política de privacidad"),
});

type FormData = z.infer<typeof schema>;

const inputClass =
  "w-full bg-[#161616] border border-[#3A3A3A] rounded-[4px] px-4 py-3 text-white text-sm placeholder-[#7A7A7A] focus:outline-none focus:border-[#D72323] transition-colors duration-200";
const errorClass = "mt-1 text-[#E63333] text-xs flex items-center gap-1";

export default function DistributorForm() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
  });

  const onSubmit = async (_data: FormData) => {
    // TODO: integrate with Resend / server action
    await new Promise((r) => setTimeout(r, 800));
    setSubmitted(true);
  };

  return (
    <section
      aria-label="Formulario de captación de distribuidores"
      className="bg-[#111111] section-padding"
    >
      <div className="container-dfg">
        <div className="max-w-[800px] mx-auto">
          <div className="text-center mb-10">
            <SectionLabel text="Ser Distribuidor" className="justify-center" />
            <h2
              className="text-white font-bold mb-4"
              style={{
                fontSize: "clamp(1.5rem, 3vw, 2.5rem)",
                lineHeight: "1.1",
              }}
            >
              ¿Distribuyes repuestos
              <br />
              heavy-duty en tu región?
            </h2>
            <p className="text-[#7A7A7A] text-base max-w-[540px] mx-auto leading-relaxed">
              Únete a la red de distribuidores DFG y accede a condiciones
              comerciales exclusivas, soporte técnico y respaldo de marca.
            </p>
          </div>

          <AnimatePresence mode="wait">
            {submitted ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                className="bg-[#161616] border border-[#22C55E]/30 rounded-xl p-10 text-center"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2
                  size={48}
                  className="text-[#22C55E] mx-auto mb-4"
                  aria-hidden="true"
                />
                <h3 className="text-white font-bold text-xl mb-2">
                  Solicitud recibida
                </h3>
                <p className="text-[#7A7A7A] text-sm">
                  Un ejecutivo te contactará en menos de{" "}
                  <strong className="text-white">48 horas</strong>.
                </p>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.4 }}
                onSubmit={handleSubmit(onSubmit)}
                noValidate
                className="bg-[#161616] border border-[#1E1E1E] rounded-xl p-6 md:p-8"
              >
                <div className="grid md:grid-cols-2 gap-5 mb-5">
                  {/* Nombre */}
                  <div>
                    <label htmlFor="nombre" className="block text-sm text-[#C4C4C4] mb-1.5">
                      Nombre completo <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <input
                      id="nombre"
                      type="text"
                      autoComplete="name"
                      className={inputClass}
                      placeholder="Tu nombre"
                      aria-invalid={!!errors.nombre}
                      aria-describedby={errors.nombre ? "nombre-error" : undefined}
                      {...register("nombre")}
                    />
                    {errors.nombre && (
                      <p id="nombre-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.nombre.message}
                      </p>
                    )}
                  </div>

                  {/* Empresa */}
                  <div>
                    <label htmlFor="empresa" className="block text-sm text-[#C4C4C4] mb-1.5">
                      Empresa / Razón social <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <input
                      id="empresa"
                      type="text"
                      autoComplete="organization"
                      className={inputClass}
                      placeholder="Tu empresa"
                      aria-invalid={!!errors.empresa}
                      aria-describedby={errors.empresa ? "empresa-error" : undefined}
                      {...register("empresa")}
                    />
                    {errors.empresa && (
                      <p id="empresa-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.empresa.message}
                      </p>
                    )}
                  </div>

                  {/* País */}
                  <div>
                    <label htmlFor="pais" className="block text-sm text-[#C4C4C4] mb-1.5">
                      País <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <select
                      id="pais"
                      className={`${inputClass} appearance-none`}
                      aria-invalid={!!errors.pais}
                      aria-describedby={errors.pais ? "pais-error" : undefined}
                      {...register("pais")}
                    >
                      <option value="">Selecciona un país</option>
                      {["Perú", "Ecuador", "Bolivia", "Colombia", "Chile", "Brasil", "Argentina", "Otro"].map((p) => (
                        <option key={p} value={p}>{p}</option>
                      ))}
                    </select>
                    {errors.pais && (
                      <p id="pais-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.pais.message}
                      </p>
                    )}
                  </div>

                  {/* Ciudad */}
                  <div>
                    <label htmlFor="ciudad" className="block text-sm text-[#C4C4C4] mb-1.5">
                      Ciudad <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <input
                      id="ciudad"
                      type="text"
                      className={inputClass}
                      placeholder="Tu ciudad"
                      aria-invalid={!!errors.ciudad}
                      aria-describedby={errors.ciudad ? "ciudad-error" : undefined}
                      {...register("ciudad")}
                    />
                    {errors.ciudad && (
                      <p id="ciudad-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.ciudad.message}
                      </p>
                    )}
                  </div>

                  {/* Teléfono */}
                  <div>
                    <label htmlFor="telefono" className="block text-sm text-[#C4C4C4] mb-1.5">
                      Teléfono <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <input
                      id="telefono"
                      type="tel"
                      autoComplete="tel"
                      className={inputClass}
                      placeholder="+51 999 000 000"
                      aria-invalid={!!errors.telefono}
                      aria-describedby={errors.telefono ? "telefono-error" : undefined}
                      {...register("telefono")}
                    />
                    {errors.telefono && (
                      <p id="telefono-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.telefono.message}
                      </p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="email" className="block text-sm text-[#C4C4C4] mb-1.5">
                      Email corporativo <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      autoComplete="email"
                      className={inputClass}
                      placeholder="tu@empresa.com"
                      aria-invalid={!!errors.email}
                      aria-describedby={errors.email ? "email-error" : undefined}
                      {...register("email")}
                    />
                    {errors.email && (
                      <p id="email-error" className={errorClass} role="alert">
                        <AlertCircle size={12} aria-hidden="true" />
                        {errors.email.message}
                      </p>
                    )}
                  </div>
                </div>

                {/* Marcas multiselect */}
                <div className="mb-5">
                  <fieldset>
                    <legend className="block text-sm text-[#C4C4C4] mb-2">
                      Marcas de vehículos que manejas
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {COMPATIBLE_BRANDS.map((brand) => (
                        <label
                          key={brand}
                          className="flex items-center gap-2 cursor-pointer text-sm text-[#7A7A7A] bg-[#0A0A0A] border border-[#3A3A3A] rounded-[4px] px-3 py-1.5 hover:border-[#D72323] hover:text-[#D72323] transition-colors has-[:checked]:border-[#D72323] has-[:checked]:text-[#D72323] has-[:checked]:bg-[#D72323]/10"
                        >
                          <input
                            type="checkbox"
                            value={brand}
                            className="sr-only"
                            {...register("marcas")}
                          />
                          {brand}
                        </label>
                      ))}
                    </div>
                  </fieldset>
                </div>

                {/* Mensaje */}
                <div className="mb-5">
                  <label htmlFor="mensaje" className="block text-sm text-[#C4C4C4] mb-1.5">
                    Mensaje (opcional)
                  </label>
                  <textarea
                    id="mensaje"
                    rows={3}
                    className={`${inputClass} resize-none`}
                    placeholder="¿Qué necesitas? ¿Tienes alguna consulta específica?"
                    {...register("mensaje")}
                  />
                </div>

                {/* Privacidad */}
                <div className="mb-6">
                  <label className="flex items-start gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="mt-1 w-4 h-4 accent-[#D72323] flex-shrink-0"
                      aria-invalid={!!errors.privacidad}
                      aria-describedby={errors.privacidad ? "privacidad-error" : undefined}
                      {...register("privacidad")}
                    />
                    <span className="text-[#7A7A7A] text-sm leading-snug">
                      Acepto la{" "}
                      <a
                        href="/privacidad"
                        className="text-[#D72323] hover:underline"
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        política de privacidad
                      </a>{" "}
                      de DFG Truck Parts.{" "}
                      <span aria-hidden="true" className="text-[#D72323]">*</span>
                    </span>
                  </label>
                  {errors.privacidad && (
                    <p id="privacidad-error" className={`${errorClass} mt-1`} role="alert">
                      <AlertCircle size={12} aria-hidden="true" />
                      {errors.privacidad.message}
                    </p>
                  )}
                </div>

                <Button
                  type="submit"
                  variant="primary"
                  size="lg"
                  fullWidth
                  loading={isSubmitting}
                >
                  Enviar solicitud
                </Button>
              </motion.form>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
