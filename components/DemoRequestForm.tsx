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

export default function DemoRequest() {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phoneNumber: '',
    email: '',
    company: '',
    companySize: '',
    projectDetails: '',
    formType: 'SpaceSign',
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
      newErrors.firstName = 'First name is required.';
      isValid = false;
    }
    if (!formData.lastName.trim()) {
      newErrors.lastName = 'Last name is required.';
      isValid = false;
    }
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required.';
      isValid = false;
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Email is invalid.';
      isValid = false;
    }
    if (!formData.company.trim()) {
      newErrors.company = 'Company name is required.';
      isValid = false;
    }

    if (!formData.phoneNumber.trim()) {
      newErrors.phoneNumber = 'Phone number is required.';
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
              <span className="text-sm font-semibold text-purple-600">REQUEST A DEMO</span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-gray-900 md:text-5xl lg:text-6xl">
              Transform Your Document Workflow with{' '}
              <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                Space Sign
              </span>
            </h1>

            <p className="mb-8 text-lg leading-relaxed text-gray-600">
              Join thousands of businesses who have revolutionized their signing process. Experience
              the power of legally binding e-signatures, seamless integrations, and enterprise-grade
              security.
            </p>

            <div className="space-y-6">
              {[
                {
                  icon: Shield,
                  title: 'Bank-Grade Security',
                  desc: 'Military-grade encryption and compliance with global regulations (ESIGN, eIDAS).',
                },
                {
                  icon: Zap,
                  title: 'Lightning Fast Signing',
                  desc: 'Send, sign, and close deals in minutes, not days. Zero learning curve.',
                },
                {
                  icon: CheckCircle,
                  title: 'Seamless Integrations',
                  desc: 'Connect with 900+ apps including Salesforce, Google Workspace, and more.',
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
                <h2 className="mb-2 text-3xl font-bold text-gray-900">Request Received!</h2>
                <p className="text-lg text-gray-600">
                  Our team will contact you within 24 hours to schedule your personalized demo.
                </p>
              </div>
            ) : (
              <>
                <h2 className="mb-2 text-2xl font-bold text-gray-900">
                  Schedule Your Personalized Demo
                </h2>
                <p className="mb-8 text-gray-600">
                  See Space Sign in action. Let&apos;s discuss your unique needs.
                </p>

                <form onSubmit={handleSubmit} noValidate>
                  {/* First + Last Name */}
                  <div className="grid gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="firstName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        First Name*
                      </label>
                      <input
                        type="text"
                        name="firstName"
                        id="firstName"
                        autoComplete="given-name"
                        value={formData.firstName}
                        onChange={handleChange}
                        className={`block w-full rounded-lg border-2 ${
                          errors.firstName ? 'border-red-500' : 'border-gray-200'
                        } bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200`}
                        placeholder="John"
                      />
                      {errors.firstName && (
                        <p className="mt-1 text-xs text-red-500">{errors.firstName}</p>
                      )}
                    </div>
                    <div>
                      <label
                        htmlFor="lastName"
                        className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                      >
                        Last Name*
                      </label>
                      <input
                        type="text"
                        name="lastName"
                        id="lastName"
                        autoComplete="family-name"
                        value={formData.lastName}
                        onChange={handleChange}
                        className={`block w-full rounded-lg border-2 ${
                          errors.lastName ? 'border-red-500' : 'border-gray-200'
                        } bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200`}
                        placeholder="Doe"
                      />
                      {errors.lastName && (
                        <p className="mt-1 text-xs text-red-500">{errors.lastName}</p>
                      )}
                    </div>
                  </div>

                  {/* Email */}
                  <div className="mt-6">
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      Work Email*
                    </label>
                    <input
                      type="email"
                      name="email"
                      id="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={handleChange}
                      className={`block w-full rounded-lg border-2 ${
                        errors.email ? 'border-red-500' : 'border-gray-200'
                      } bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200`}
                      placeholder="john.doe@company.com"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-500">{errors.email}</p>}
                  </div>

                  {/* Phone Number */}
                  <div className="mt-6">
                    <label
                      htmlFor="phoneNumber"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      Phone Number with Country Code*
                    </label>
                    <input
                      type="tel"
                      name="phoneNumber"
                      id="phoneNumber"
                      autoComplete="tel"
                      value={formData.phoneNumber}
                      onChange={handleChange}
                      placeholder="+1 234 567 8900"
                      className={`block w-full rounded-lg border-2 ${
                        errors.phoneNumber ? 'border-red-500' : 'border-gray-200'
                      } bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200`}
                    />
                    {errors.phoneNumber && (
                      <p className="mt-1 text-xs text-red-500">{errors.phoneNumber}</p>
                    )}
                  </div>

                  {/* Company */}
                  <div className="mt-6">
                    <label
                      htmlFor="company"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      Company Name*
                    </label>
                    <input
                      type="text"
                      name="company"
                      id="company"
                      autoComplete="organization"
                      value={formData.company}
                      onChange={handleChange}
                      className={`block w-full rounded-lg border-2 ${
                        errors.company ? 'border-red-500' : 'border-gray-200'
                      } bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200`}
                      placeholder="company name"
                    />
                    {errors.company && (
                      <p className="mt-1 text-xs text-red-500">{errors.company}</p>
                    )}
                  </div>

                  {/* Company Size */}
                  <div className="mt-6">
                    <label
                      htmlFor="companySize"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      Company Size
                    </label>
                    <select
                      id="companySize"
                      name="companySize"
                      autoComplete="organization-size"
                      value={formData.companySize}
                      onChange={handleChange}
                      className="block w-full rounded-lg border-2 border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
                    >
                      <option value="">Please select</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-1000">201-1000 employees</option>
                      <option value="1000+">1000+ employees</option>
                    </select>
                  </div>

                  {/* Project Details */}
                  <div className="mt-6">
                    <label
                      htmlFor="projectDetails"
                      className="mb-2 block text-sm font-bold text-gray-700 uppercase tracking-wide"
                    >
                      Tell Us About Your Needs
                    </label>
                    <textarea
                      id="projectDetails"
                      name="projectDetails"
                      rows={4}
                      autoComplete="off"
                      value={formData.projectDetails}
                      onChange={handleChange}
                      maxLength={500}
                      className="block w-full rounded-lg border-2 border-gray-200 bg-gray-50 px-4 py-3 text-base text-gray-900 transition-colors focus:border-purple-500 focus:outline-none focus:ring-2 focus:ring-purple-200"
                      placeholder="What documents do you need to sign? How many signers? Any specific requirements?"
                    />
                    <p className="mt-1 text-right text-xs text-gray-500">
                      {formData.projectDetails.length}/500
                    </p>
                  </div>

                  {/* Submit */}
                  <div className="mt-8">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex w-full items-center justify-center rounded-xl bg-gradient-to-r from-purple-600 to-blue-600 px-8 py-4 text-base font-bold text-white transition-all duration-300 hover:from-purple-700 hover:to-blue-700 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {loading ? (
                        <Loader className="h-5 w-5 animate-spin" />
                      ) : (
                        'Schedule My Demo'
                      )}
                    </button>
                  </div>

                  {/* Error */}
                  {error && (
                    <div className="mt-4 flex items-center rounded-lg bg-red-50 p-4 text-red-600">
                      <AlertCircle className="mr-2 h-5 w-5 flex-shrink-0" />
                      <p className="text-sm">
                        {error.message || 'Something went wrong. Please try again.'}
                      </p>
                    </div>
                  )}
                </form>

                <p className="mt-6 text-center text-xs text-gray-500">
                  By submitting this form, you agree to our Terms of Service and Privacy Policy.
                </p>
              </>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  );
}