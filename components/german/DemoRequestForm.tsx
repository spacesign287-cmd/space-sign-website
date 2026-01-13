'use client';

import { useMutation } from '@apollo/client/react';
import { gql } from '@apollo/client';
import { useState } from 'react';
import { CheckCircle, Loader, AlertCircle, FileSignature, Shield, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

// GraphQL Mutation
const CREATE_DEMO_REQUEST = gql`
  mutation CreateDemoRequest($input: CreateDemoRequestInput!) {
    createDemoRequest(input: $input) {
      _id
      firstName
      lastName
      email
      company
      phoneNumber
      companySize
      projectDetails
      formType
    }
  }
`;

export default function GermanDemoRequest() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    company: '',
    companySize: '',
    projectDetails: '',
    formType: 'SpaceSign-German',
  });

  const [errors, setErrors] = useState({
    firstName: '',
    lastName: '',
    email: '',
    company: '',
    phoneNumber: '',
  });

  const [createDemoRequest, { loading, error, data }] = useMutation(CREATE_DEMO_REQUEST);

  const isSuccess = !!data;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const validateForm = () => {
    const newErrors = {
      firstName: '',
      lastName: '',
      email: '',
      company: '',
      phoneNumber: '',
    };
    let isValid = true;

    if (!formData.firstName.trim()) {
      newErrors.firstName = 'Vorname ist erforderlich.';
      isValid = false;
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Nachname ist erforderlich.';
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = 'E-Mail ist erforderlich.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Ungültiges E-Mail-Format.';
      isValid = false;
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Firmenname ist erforderlich.';
      isValid = false;
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Telefonnummer ist erforderlich.';
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      await createDemoRequest({ variables: { input: formData } });
    }
  };

  return (
    <section className="pt-24 pb-12 md:pt-32 md:pb-20">
      <div className="container mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
          {/* Left Content - Static for SEO */}
          <div>
            <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-purple-100 px-4 py-2">
              <FileSignature className="h-4 w-4 text-purple-600" />
              <span className="text-sm font-semibold text-purple-600">Demo Anfordern</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
              Transformieren Sie Ihre Dokumenten-Workflows mit{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Space Sign
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              Schließen Sie sich Tausenden von Unternehmen an, die ihre Signaturprozesse revolutioniert haben. Erleben Sie rechtsgültige elektronische Signaturen, nahtlose Integrationen und Enterprise-Sicherheit.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Shield,
                  title: 'Bank-Level Sicherheit',
                  desc: 'Militärische Verschlüsselung, konform mit globalen Vorschriften (ESIGN, eIDAS).',
                },
                {
                  icon: Zap,
                  title: 'Blitzschnelles Signieren',
                  desc: 'Senden, signieren und Deals abschließen in Minuten statt Tagen. Keine Lernkurve.',
                },
                {
                  icon: CheckCircle,
                  title: 'Nahtlose Integration',
                  desc: 'Verbinden Sie sich mit über 900 Apps, einschließlich Salesforce, Google Workspace und mehr.',
                },
              ].map((item) => (
                <div key={item.title} className="flex items-start gap-4">
                  <div className="flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-purple-100 to-blue-100">
                    <item.icon className="h-6 w-6 text-purple-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-gray-900">{item.title}</h3>
                    <p className="text-sm text-gray-600">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Form - Minimal animations */}
          <motion.div
            className="rounded-3xl border-2 border-purple-200 bg-white p-8 shadow-xl lg:p-10"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            {isSuccess ? (
              <div className="py-12 text-center">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                >
                  <CheckCircle className="mx-auto mb-6 h-20 w-20 text-green-500" />
                </motion.div>
                <h2 className="mb-2 text-3xl font-bold text-gray-900">Anfrage erhalten!</h2>
                <p className="text-lg text-gray-600">
                  Unser Team wird sich innerhalb von 24 Stunden mit Ihnen in Verbindung setzen.
                </p>
              </div>
            ) : (
              <>
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  Planen Sie Ihre persönliche Demo
                </h2>
                <p className="mb-8 text-gray-600">
                  Sehen Sie die Leistungsfähigkeit von Space Sign in Aktion.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  {/* First + Last Name */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        VORNAME*
                      </label>
                      <input
                        type="text"
                        id="firstName"
                        name="firstName"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.firstName ? 'border-red-400' : 'border-gray-200'
                          }`}
                        placeholder="Ihr Vorname"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-sm text-red-500">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        NACHNAME*
                      </label>
                      <input
                        type="text"
                        id="lastName"
                        name="lastName"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.lastName ? 'border-red-400' : 'border-gray-200'
                          }`}
                        placeholder="Ihr Nachname"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-sm text-red-500">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mt-6">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      GESCHÄFTS-E-MAIL*
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.email ? 'border-red-400' : 'border-gray-200'
                        }`}
                      placeholder="Ihre Geschäfts-E-Mail"
                    />
                    {errors.email && (
                      <p className="mt-1 text-sm text-red-500">{errors.email}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div className="mt-6">
                    <label
                      htmlFor="phoneNumber"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      TELEFONNUMMER*
                    </label>
                    <input
                      type="tel"
                      id="phoneNumber"
                      name="phoneNumber"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.phoneNumber ? 'border-red-400' : 'border-gray-200'
                        }`}
                      placeholder="Ihre Telefonnummer"
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-sm text-red-500">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="mt-6">
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      FIRMENNAME*
                    </label>
                    <input
                      type="text"
                      id="company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      className={`w-full rounded-xl border-2 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500 ${errors.company ? 'border-red-400' : 'border-gray-200'
                        }`}
                      placeholder="Ihr Firmenname"
                    />
                    {errors.company && (
                      <p className="mt-1 text-sm text-red-500">{errors.company}</p>
                    )}
                  </div>

                  {/* Company Size */}
                  <div className="mt-6">
                    <label
                      htmlFor="companySize"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      UNTERNEHMENSGRÖSSE
                    </label>
                    <select
                      id="companySize"
                      name="companySize"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                    >
                      <option value="">Unternehmensgröße auswählen</option>
                      <option value="1-10">1-10 Mitarbeiter</option>
                      <option value="11-50">11-50 Mitarbeiter</option>
                      <option value="51-200">51-200 Mitarbeiter</option>
                      <option value="201-500">201-500 Mitarbeiter</option>
                      <option value="501+">501+ Mitarbeiter</option>
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="mt-6">
                    <label
                      htmlFor="projectDetails"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      ERZÄHLEN SIE UNS MEHR ÜBER IHRE ANFORDERUNGEN
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      value={formData.projectDetails}
                      onChange={handleChange}
                      className="w-full rounded-xl border-2 border-gray-200 px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                      placeholder="Beschreiben Sie Ihren Anwendungsfall, aktuelle Herausforderungen oder Funktionen, über die Sie mehr erfahren möchten..."
                    />
                  </div>

                  {/* Error message */}
                  {error && (
                    <div className="mt-4 flex items-center gap-2 rounded-lg bg-red-50 p-3 text-red-600">
                      <AlertCircle className="h-5 w-5" />
                      <span className="text-sm">Fehler beim Absenden des Formulars. Bitte versuchen Sie es erneut.</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <motion.button
                    type="submit"
                    disabled={loading}
                    className="mt-8 w-full rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 py-4 font-bold text-white shadow-lg transition-all hover:from-purple-700 hover:to-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    {loading ? (
                      <span className="flex items-center justify-center gap-2">
                        <Loader className="h-5 w-5 animate-spin" />
                        Wird gesendet...
                      </span>
                    ) : (
                      'Demo Anfordern'
                    )}
                  </motion.button>

                  <p className="mt-4 text-center text-xs text-gray-500">
                    Mit dem Absenden dieses Formulars stimmen Sie unserer{' '}
                    <a href="/de/termspolicy/privacypolicy" className="text-purple-600 hover:underline">
                      Datenschutzerklärung
                    </a>
                    {' '}zu.
                  </p>
                </form>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
