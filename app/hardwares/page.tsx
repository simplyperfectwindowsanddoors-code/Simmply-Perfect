import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  Download,
  Ruler,
  ShieldCheck,
  Scale,
  FileText,
  Grip,
  KeyRound,
  Layers,
  MoveHorizontal,
  Phone,
  ScanLine,
  Wrench,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/home/Footer";
import PdfViewer from "@/components/catalogs/PdfViewer";
import PageStructuredData from "@/components/seo/PageStructuredData";
import { createPageMetadata } from "@/lib/seo";
import {
  hardwareCatalogue,
  hardwareCatalogueFile,
  hardwareCollections,
  hardwareSelectionSteps,
} from "@/data/hardwares";

const page = {
  title: "Hardwares | UPVC Hardware, Tools & Accessories",
  description:
    "Discover window and door hardware, handles, rollers, locks, hinges and fabrication essentials. Browse and download the complete UPVC hardware catalogue.",
  path: "/hardwares",
};

export const metadata: Metadata = createPageMetadata(page);

const primaryLink =
  "inline-flex items-center justify-center gap-3 rounded-2xl bg-[#0A2E6F] px-6 py-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-[#0c3784] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2E6F]";
const secondaryLink =
  "inline-flex items-center justify-center gap-3 rounded-2xl border border-slate-300 bg-white px-6 py-4 text-sm font-bold text-[#0A2E6F] transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0A2E6F]";
const collectionIcons = [KeyRound, MoveHorizontal, Grip, Layers, ScanLine, Wrench];
const selectionIcons = [ScanLine, Ruler, Scale, CheckCircle2];

export default function HardwaresPage() {
  return (
    <>
      <Navbar />
      <PageStructuredData {...page} />
      <main className="overflow-hidden bg-[#FAFBFD] selection:bg-[#0A2E6F] selection:text-white">
        <section className="relative bg-gradient-to-b from-slate-50 via-white to-transparent pb-20 pt-36 sm:pb-24 sm:pt-44">
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[linear-gradient(to_right,#80808008_1px,transparent_1px),linear-gradient(to_bottom,#80808008_1px,transparent_1px)] bg-[size:42px_42px]"
          />
          <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
            <div className="min-w-0">
              <nav
                aria-label="Breadcrumb"
                className="mb-8 flex flex-wrap gap-2 text-sm text-slate-500"
              >
                <Link href="/" className="hover:text-[#0A2E6F]">Home</Link>
                <span aria-hidden="true">/</span>
                <span aria-current="page">Hardwares</span>
              </nav>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A2E6F]">
                Window & Door Essentials
              </p>
              <h1 className="mt-5 bg-gradient-to-r from-[#0A2E6F] to-blue-500 bg-clip-text text-5xl font-black leading-tight tracking-tight text-transparent sm:text-7xl xl:text-8xl">
                Hardwares
              </h1>
              <p className="mt-6 text-2xl font-bold leading-snug text-[#071224] sm:text-3xl">
                Small details.<br />Everyday difference.
              </p>
              <p className="mt-6 max-w-lg text-lg leading-8 text-slate-600">
                From the handle you reach for to the rollers behind each slide,
                find the components that bring your windows and doors together.
              </p>
              <div className="mt-9 flex flex-wrap gap-4">
                <a href="#collection" className={primaryLink}>Explore the Range</a>
                <a href="#catalogue" className={secondaryLink}>
                  <FileText size={18} aria-hidden="true" />Browse Catalogue
                </a>
              </div>
            </div>
            <div className="relative min-w-0">
              <Image
                src="/hardwares/door-handle.webp"
                alt="Silver handle and key cylinder on a white door"
                width={989}
                height={1400}
                sizes="(max-width: 1023px) 100vw, 50vw"
                priority
                className="h-[380px] w-full rounded-[36px] object-cover shadow-[0_30px_80px_rgba(10,46,111,0.12)] sm:h-[480px] lg:h-[540px]"
              />
              <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/70 bg-white/95 px-5 py-4 shadow-lg">
                <p className="text-xs font-bold uppercase tracking-widest text-[#0A2E6F]">
                  Form. Function. Finishing touches.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="collection" className="scroll-mt-24 border-t border-slate-200 bg-white py-16 sm:py-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mb-10 max-w-2xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A2E6F]">The Collection</p>
              <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#071224] sm:text-4xl">
                A place for every piece.
              </h2>
              <p className="mt-5 text-lg leading-8 text-slate-600">
                A window or door is a system of connected parts. Handles operate
                the mechanism, rollers and hinges support movement, and seals
                complete the frame. Explore the range by the role each part plays.
              </p>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {hardwareCollections.map((collection, index) => {
                const Icon = collectionIcons[index];
                return (
                  <article key={collection.title} className="group flex min-w-0 flex-col rounded-[24px] border border-slate-200 bg-[#FAFBFD] p-6 transition-colors hover:border-[#0A2E6F]/30 sm:p-7">
                    <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#0A2E6F]/[0.06] text-[#0A2E6F]">
                      <Icon size={23} aria-hidden="true" />
                    </div>
                    <h3 className="text-xl font-bold text-[#071224]">{collection.title}</h3>
                    <p className="mt-3 leading-7 text-slate-600">{collection.description}</p>
                    <p className="mt-5 border-t border-slate-200 pt-4 text-sm leading-6 text-[#0A2E6F]">
                      {collection.examples}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section id="catalogue" className="scroll-mt-24 py-20 sm:py-28" aria-labelledby="catalogue-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)] lg:gap-14">
              <div className="min-w-0">
                <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A2E6F]">Product Library</p>
                    <h2 id="catalogue-title" className="mt-3 text-2xl font-black text-[#071224] sm:text-3xl">Explore the catalogue</h2>
                  </div>
                  <a href={hardwareCatalogue} download className={primaryLink}>
                    <Download size={17} aria-hidden="true" />Download PDF
                  </a>
                </div>
                <p className="mb-5 text-sm leading-7 text-slate-600">Browse all 48 pages. Scroll or swipe through the reader and zoom in for dimensions.</p>
                <div className="overflow-hidden rounded-[24px] border border-slate-200 bg-white shadow-[0_15px_50px_rgba(15,23,42,0.06)]">
                  <div className="flex items-center gap-3 border-b border-slate-200 px-5 py-4">
                    <FileText className="shrink-0 text-[#0A2E6F]" size={23} aria-hidden="true" />
                    <div>
                      <p className="text-sm font-bold text-[#071224]">Hardwares Catalogue</p>
                      <p className="mt-0.5 text-xs text-slate-500">48 pages · PDF · {hardwareCatalogueFile.size}</p>
                    </div>
                  </div>
                  <PdfViewer
                    src={hardwareCatalogue}
                    title="Hardwares catalogue"
                    className="h-[65dvh] min-h-[300px] max-h-[680px] lg:h-[640px]"
                  />
                </div>
                <p className="mt-4 text-sm leading-6 text-slate-500">Keep the PDF for the complete product codes, assembly drawings, dimensions and set contents.</p>
              </div>

              <div className="min-w-0 lg:pt-4">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A2E6F]">Beyond the Handle</p>
                <h2 className="mt-4 text-3xl font-black leading-tight tracking-tight text-[#071224] sm:text-4xl">
                  The right components.<br />The complete system.
                </h2>
                <p className="mt-6 text-lg leading-8 text-slate-600">
                  Hardware selection goes beyond appearance. The opening style,
                  profile geometry and sash weight determine which components
                  belong together. Our catalogue brings those details into one
                  reference for windows, doors and fabrication work.
                </p>
                <div className="mt-8 space-y-6">
                  {[
                    { title: "Mechanisms that work together", text: "Explore sliding and casement locking hardware alongside the handles, cylinders and strikers used with each door set." },
                    { title: "Materials by component", text: "The roller range includes mild steel, stainless steel and nylon frames, with nylon, metal and brass-coated wheel options depending on the model." },
                    { title: "Finishing and fabrication", text: "Find gasket profiles, mesh, packers and fasteners alongside drill bits, cleaning tools and portable machines. Touch pens are listed in five colours." },
                  ].map((feature) => (
                    <div key={feature.title} className="flex items-start gap-3">
                      <CheckCircle2 className="mt-1 shrink-0 text-[#0A2E6F]" size={21} aria-hidden="true" />
                      <div><h3 className="font-bold text-[#071224]">{feature.title}</h3><p className="mt-2 leading-7 text-slate-600">{feature.text}</p></div>
                    </div>
                  ))}
                </div>
                <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-5 sm:p-6">
                  <h3 className="text-lg font-bold text-[#071224]">Locking options that fit the opening</h3>
                  <p className="mt-3 leading-7 text-slate-600">
                    Sliding and casement windows use different espagnolette
                    (ESPAG) mechanisms. The catalogue lists sliding ESPAGs with
                    7.5 mm and 15 mm backsets, and casement ESPAGs with 22 mm and
                    30 mm backsets. Compare the backset and overall dimensions
                    with your profile before selecting a mechanism.
                  </p>
                  <p className="mt-4 leading-7 text-slate-600">
                    Cylinder options include 60 mm and 90 mm sizes, with keys
                    on both sides or a key on one side and a knob on the other.
                    Check the handle, locking mechanism, cylinder and matching
                    strikers together when specifying a complete door set.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#071224] py-20 sm:py-24" aria-labelledby="selection-title">
          <div className="mx-auto max-w-7xl px-6 lg:px-8">
            <div className="mx-auto max-w-2xl text-center">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-blue-200">A Practical Selection Guide</p>
              <h2 id="selection-title" className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl">From the opening to the right part.</h2>
              <p className="mt-5 text-lg leading-8 text-slate-300">Use these checks to narrow your selection before discussing a new project or replacement component.</p>
            </div>
            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {hardwareSelectionSteps.map((step, index) => {
                const Icon = selectionIcons[index];
                return (
                  <article key={step.title} className="min-w-0 rounded-[24px] border border-white/10 bg-white/[0.04] p-6">
                    <Icon size={30} className="text-blue-200" aria-hidden="true" />
                    <h3 className="mt-6 text-lg font-bold text-white">{step.title}</h3>
                    <p className="mt-4 leading-7 text-slate-300">{step.description}</p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        <section className="bg-white py-20 sm:py-24" aria-labelledby="specification-title">
          <div className="mx-auto grid max-w-7xl gap-10 px-6 lg:grid-cols-2 lg:gap-16 lg:px-8">
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#0A2E6F]">Before You Order</p>
              <h2 id="specification-title" className="mt-4 text-3xl font-black leading-tight text-[#071224] sm:text-4xl">Make the specification clear.</h2>
              <p className="mt-6 text-lg leading-8 text-slate-600">For a replacement part, share a photo of the existing component, its measurements and any visible code. For a new opening, share the system type and the relevant catalogue page.</p>
              <div className="mt-7 flex flex-wrap gap-3">
                {["Opening type", "Profile & dimensions", "Product code", "Quantity & set contents"].map((label) => <span key={label} className="rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm font-semibold text-[#0A2E6F]">{label}</span>)}
              </div>
            </div>
            <div className="min-w-0 rounded-[28px] border border-slate-200 bg-slate-50 p-7 sm:p-9">
              <ShieldCheck className="text-[#0A2E6F]" size={35} aria-hidden="true" />
              <h3 className="mt-5 text-2xl font-bold text-[#071224]">Warranty, in writing.</h3>
              <p className="mt-4 leading-8 text-slate-600">The catalogue includes a 10-year warranty certificate from the date of invoicing for manufacturing defects, including powder coating and the working of goods. Refer to the certificate for its wording and confirm coverage for the selected products when enquiring.</p>
              <a href={`${hardwareCatalogue}#page=47`} target="_blank" rel="noopener noreferrer" className="mt-5 inline-block text-sm font-bold text-[#0A2E6F] underline underline-offset-4">Read the original warranty certificate (new tab)</a>
            </div>
          </div>
        </section>

        <section className="bg-white px-6 pb-16 sm:pb-20 lg:px-8">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-6 rounded-[28px] bg-[#0A2E6F] p-7 sm:p-10 lg:flex-row lg:items-center">
            <div className="min-w-0 max-w-xl">
              <h2 className="text-2xl font-bold text-white sm:text-3xl">Find the right fit.</h2>
              <p className="mt-3 leading-7 text-blue-100">Tell us about your windows, doors or fabrication requirements.</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contact" className={secondaryLink}>Enquire About Hardware</Link>
              <a href="tel:+919390719623" className="inline-flex items-center gap-2 rounded-2xl border border-white/30 px-5 py-4 text-sm font-semibold text-white hover:bg-white/10">
                <Phone size={16} aria-hidden="true" />Call Us
              </a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
