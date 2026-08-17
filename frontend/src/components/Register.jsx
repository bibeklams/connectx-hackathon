import { Formik, Form, Field, FieldArray, ErrorMessage } from "formik";
import * as Yup from "yup";
import { registerTeam } from "../services/userService";

const validationSchema = Yup.object({
  teamName: Yup.string().trim().required("Team name is required"),

  teamMembers: Yup.array()
    .of(
      Yup.object({
        name: Yup.string().trim().required("Member name is required"),
      }),
    )
    .min(1, "At least one team member is required")
    .max(4, "Maximum 4 members allowed"),

  email: Yup.string()
    .email("Enter a valid email")
    .required("Email is required"),

  phone: Yup.string().trim().required("Phone number is required"),
});

const Register = () => {
  return (
    <section id="register" className="bg-black px-6 py-24 sm:py-32">
      <div className="mx-auto max-w-3xl">
        {/* Heading */}
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-violet-500">
            Join the Hackathon
          </p>

          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            Register Your
            <span className="text-violet-500"> Team</span>
          </h2>

          <p className="mt-5 text-gray-400">
            Fill in your team details and secure your place.
          </p>
        </div>

        <Formik
          initialValues={{
            teamName: "",
            teamMembers: [{ name: "" }],
            email: "",
            phone: "",
          }}
          validationSchema={validationSchema}
          onSubmit={async (values, { setSubmitting, resetForm }) => {
            try {
              const result = await registerTeam(values);

              console.log(result);

              alert("Team registered successfully!");

              resetForm();
            } catch (error) {
              console.error(error);

              alert(
                error.response?.data?.message ||
                  "Registration failed. Please try again.",
              );
            } finally {
              setSubmitting(false);
            }
          }}
        >
          {({ values, isSubmitting }) => (
            <Form className="mt-12 rounded-2xl border border-white/10 bg-zinc-950 p-6 sm:p-8">
              {/* Team Name */}
              <div>
                <label className="mb-2 block text-sm text-gray-300">
                  Team Name
                </label>

                <Field
                  name="teamName"
                  type="text"
                  placeholder="Enter your team name"
                  className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-violet-500"
                />

                <ErrorMessage
                  name="teamName"
                  component="p"
                  className="mt-1 text-sm text-red-400"
                />
              </div>

              {/* Team Members */}
              <FieldArray name="teamMembers">
                {({ push, remove }) => (
                  <div className="mt-6">
                    <div className="mb-3 flex justify-between">
                      <label className="text-sm text-gray-300">
                        Team Members
                      </label>

                      <span className="text-xs text-gray-500">
                        {values.teamMembers.length}/4
                      </span>
                    </div>

                    <div className="space-y-3">
                      {values.teamMembers.map((_, index) => (
                        <div key={index} className="flex gap-2">
                          <div className="flex-1">
                            <Field
                              name={`teamMembers.${index}.name`}
                              type="text"
                              placeholder={`Member ${index + 1} name`}
                              className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-violet-500"
                            />

                            <ErrorMessage
                              name={`teamMembers.${index}.name`}
                              component="p"
                              className="mt-1 text-sm text-red-400"
                            />
                          </div>

                          {values.teamMembers.length > 1 && (
                            <button
                              type="button"
                              onClick={() => remove(index)}
                              className="rounded-lg border border-white/10 px-4 text-sm text-gray-400 hover:text-red-400"
                            >
                              Remove
                            </button>
                          )}
                        </div>
                      ))}
                    </div>

                    {values.teamMembers.length < 4 && (
                      <button
                        type="button"
                        onClick={() => push({ name: "" })}
                        className="mt-3 text-sm text-violet-400"
                      >
                        + Add Team Member
                      </button>
                    )}
                  </div>
                )}
              </FieldArray>

              {/* Email */}
              <div className="mt-6">
                <label className="mb-2 block text-sm text-gray-300">
                  Email Address
                </label>

                <Field
                  name="email"
                  type="email"
                  placeholder="team@example.com"
                  className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-violet-500"
                />

                <ErrorMessage
                  name="email"
                  component="p"
                  className="mt-1 text-sm text-red-400"
                />
              </div>

              {/* Phone */}
              <div className="mt-6">
                <label className="mb-2 block text-sm text-gray-300">
                  Phone Number
                </label>

                <Field
                  name="phone"
                  type="tel"
                  placeholder="98XXXXXXXX"
                  className="w-full rounded-lg border border-white/10 bg-black px-4 py-3 text-white outline-none focus:border-violet-500"
                />

                <ErrorMessage
                  name="phone"
                  component="p"
                  className="mt-1 text-sm text-red-400"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="mt-8 w-full rounded-lg bg-violet-600 px-6 py-3.5 font-semibold text-white transition hover:bg-violet-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {isSubmitting ? "Registering..." : "Register Team →"}
              </button>
            </Form>
          )}
        </Formik>
      </div>
    </section>
  );
};

export default Register;
