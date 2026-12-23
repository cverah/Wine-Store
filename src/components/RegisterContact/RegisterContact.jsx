import { useState } from "react";
import emailjs from "@emailjs/browser";
import { Field, Form, Formik } from "formik";
import { TextField } from "formik-mui";
import {
  CircularProgress,
  InputAdornment,
  MenuItem,
} from "@mui/material";
import PermIdentityIcon from "@mui/icons-material/PermIdentity";
import HomeWorkOutlinedIcon from "@mui/icons-material/HomeWorkOutlined";
import AttachEmailIcon from "@mui/icons-material/AttachEmail";
import PhonePausedOutlinedIcon from "@mui/icons-material/PhonePausedOutlined";
import LocationCityOutlinedIcon from "@mui/icons-material/LocationCityOutlined";
import {
  RegistrationContact,
  initialValues,
} from "../../formik/formik_contact";
import { credential_send_email } from "../../credentail_send_email";
import {
  messageError,
  messageSuccess,
} from "../../messages_modal/modal_messages";

const cities = [
  "Abancay",
  "Andahuaylas",
  "Chincheros",
  "Antabamba",
  "Cotabambas",
  "Aymaraes",
];

const RegisterContact = () => {
  const [submitError, setSubmitError] = useState("");

  async function handleForm(values, { setSubmitting, resetForm }) {
    setSubmitError("");

    // Formulario oculto para que EmailJS reciba los campos por nombre.
    const hiddenForm = document.createElement("form");
    hiddenForm.style.display = "none";

    Object.entries(values).forEach(([key, value]) => {
      const input = document.createElement("input");
      input.type = "hidden";
      input.name = key;
      input.value = value ?? "";
      hiddenForm.appendChild(input);
    });

    document.body.appendChild(hiddenForm);

    try {
      const result = await emailjs.sendForm(
        credential_send_email.service_id,
        credential_send_email.template_id,
        hiddenForm,
        credential_send_email.user_id
      );

      if (result.text === "OK") {
        messageSuccess(
          "¡Correo enviado! Me contactaré contigo en el menor tiempo posible, gracias por contactarme."
        );
        resetForm();
      } else {
        const errorText = `Ocurrió un problema: ${result.text}`;
        setSubmitError(errorText);
        messageError(errorText);
      }
    } catch {
      const errorText =
        "No se pudo enviar el mensaje. Inténtalo nuevamente o contáctanos por WhatsApp.";
      setSubmitError(errorText);
      messageError(errorText);
    } finally {
      if (hiddenForm.parentNode) {
        document.body.removeChild(hiddenForm);
      }
      setSubmitting(false);
    }
  }

  return (
    <div className="surface-card min-w-0 p-5 sm:p-7">
      <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">
        Déjanos tus datos
      </h2>
      <p className="mt-2 max-w-xl text-sm leading-relaxed text-mist sm:text-base">
        Déjanos tus datos e inmediatamente nos pondremos en contacto contigo.
      </p>

      <Formik
        initialValues={initialValues}
        onSubmit={handleForm}
        validationSchema={RegistrationContact.Contact}
      >
        {({ isSubmitting }) => (
          <Form className="mt-6" noValidate aria-busy={isSubmitting}>
            <div className="grid gap-x-4 gap-y-5 sm:grid-cols-2">
              <div>
                <label htmlFor="fullname" className="field-label">
                  Nombre completo
                </label>
                <Field
                  component={TextField}
                  name="fullname"
                  id="fullname"
                  type="text"
                  placeholder="Ejm. Juan Pérez"
                  autoComplete="name"
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PermIdentityIcon aria-hidden="true" />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>

              <div>
                <label htmlFor="company" className="field-label">
                  Compañía
                </label>
                <Field
                  component={TextField}
                  name="company"
                  id="company"
                  type="text"
                  placeholder="Ejm. Viñería Abancay"
                  autoComplete="organization"
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <HomeWorkOutlinedIcon aria-hidden="true" />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>

              <div>
                <label htmlFor="email" className="field-label">
                  Email
                </label>
                <Field
                  component={TextField}
                  name="email"
                  id="email"
                  type="email"
                  placeholder="Ejm. juan@gmail.com"
                  autoComplete="email"
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <AttachEmailIcon aria-hidden="true" />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>

              <div>
                <label htmlFor="phone" className="field-label">
                  Celular
                </label>
                <Field
                  component={TextField}
                  name="phone"
                  id="phone"
                  type="tel"
                  placeholder="Ejm: 958415624"
                  autoComplete="tel"
                  inputProps={{ inputMode: "tel" }}
                  required
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <PhonePausedOutlinedIcon aria-hidden="true" />
                      </InputAdornment>
                    ),
                  }}
                />
              </div>

              <div className="sm:col-span-2 sm:max-w-[calc(50%-0.5rem)]">
                <label htmlFor="city" className="field-label">
                  Ciudad
                </label>
                <Field
                  component={TextField}
                  name="city"
                  id="city"
                  select
                  SelectProps={{
                    displayEmpty: true,
                    renderValue: (selected) =>
                      selected ? selected : "Seleccione una ciudad",
                  }}
                  fullWidth
                  InputProps={{
                    startAdornment: (
                      <InputAdornment position="start">
                        <LocationCityOutlinedIcon aria-hidden="true" />
                      </InputAdornment>
                    ),
                  }}
                >
                  {cities.map((city) => (
                    <MenuItem key={city} value={city}>
                      {city}
                    </MenuItem>
                  ))}
                  <MenuItem value="otro">Soy de otro Lugar</MenuItem>
                </Field>
              </div>
            </div>

            {submitError && (
              <p
                role="alert"
                className="mt-4 rounded-xl border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-800"
              >
                {submitError}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="btn-primary mt-6 w-full"
            >
              {isSubmitting ? (
                <>
                  <CircularProgress
                    size={18}
                    aria-hidden="true"
                    sx={{ color: "#FAF6EE" }}
                  />
                  Enviando...
                </>
              ) : (
                "Enviar información"
              )}
            </button>
          </Form>
        )}
      </Formik>
    </div>
  );
};

export default RegisterContact;
