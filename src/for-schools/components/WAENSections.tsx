"use client";

import { useState, type FormEvent, type ReactNode } from "react";

const programmes = [
  "Kindergarten–Year 8",
  "Years 9–10",
  "Years 11–12 (WACE)",
] as const;

const steps = [
  {
    title: "Initial Consultation",
    description: "The school engages with WAEN to discuss its institutional profile, proposed programmes and implementation readiness.",
  },
  {
    title: "Expression of Interest",
    description: "WAEN assists the school in preparing and submitting the formal EOI and supporting institutional information to SCSA.",
  },
  {
    title: "Institutional Evaluation",
    description: "SCSA reviews the application and conducts a pre-approval virtual facility assessment covering relevant academic and physical infrastructure.",
  },
  {
    title: "Approval & Licensing",
    description: "Following the applicable evaluation, the application proceeds through SCSA's approval process. Successful schools enter into the required licensing agreement with SCSA.",
  },
  {
    title: "Academic Onboarding",
    description: "School leadership, academic coordinators and teachers undertake the applicable SCSA onboarding and professional learning activities in preparation for programme delivery.",
  },
] as const;

function Eyebrow({ children }: {children: ReactNode}) {
  return <p className="waen-kicker"><span className="waen-kicker-line" />{children}</p>;
}
function FormInput({ id, label, type="text", required=false, placeholder }: {id:string; label:string; type?:string; required?:boolean; placeholder?:string}) {
  return <label className="waen-field" htmlFor={id}>
    <span>{label}{required ? <b aria-hidden="true"> *</b> : null}</span>
    <input id={id} name={id} type={type} required={required} placeholder={placeholder} maxLength={180} />
  </label>;
}

export default function WAENSections() {
  const [selectedFile, setSelectedFile] = useState("");
  const [status, setStatus] = useState("");
  const [selectedProgrammes, setSelectedProgrammes] = useState<string[]>([]);

  function toggleProgramme(name: string) {
    setSelectedProgrammes(previous => previous.includes(name) ? previous.filter(item=>item!==name) : [...previous,name]);
    setStatus("");
  }

  function saveDraft(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!form.reportValidity()) return;
    if (selectedProgrammes.length === 0) { setStatus("Please select at least one programme of interest."); return; }
    const fieldData = new FormData(form);
    const selected = fieldData.get("supportingDocument");
    if (selected instanceof File && selected.size > 10 * 1024 * 1024) {
      setStatus("The selected document must be 10 MB or smaller."); return;
    }
    const draft = {
      notice: "LOCAL DRAFT ONLY — not submitted to WAEN or SCSA. Supporting documents are not included.",
      school: fieldData.get("school"),
      level: fieldData.get("level"),
      city: fieldData.get("city"),
      campusAddress: fieldData.get("campusAddress"),
      contactName: fieldData.get("contactName"),
      designation: fieldData.get("designation"),
      email: fieldData.get("email"),
      phone: fieldData.get("phone"),
      programmes: selectedProgrammes,
      message: fieldData.get("message"),
      selectedDocumentName: selectedFile || null,
      officialForm: "https://waen.com.au/eoi-form/",
    };
    const blob = new Blob([JSON.stringify(draft, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "WAEN_Expression_of_Interest_Draft.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1500);
    setStatus("Draft downloaded to your device. It has NOT been sent to WAEN or SCSA.");
  }

  return (
    <div id="waen-content" className="waen-details">
      <section id="affiliation" className="waen-section waen-intro" aria-labelledby="waen-school-title">
        <div className="waen-container">
          <Eyebrow>BECOME A WA CURRICULUM SCHOOL</Eyebrow>
          <div className="waen-intro-grid">
            <h2 id="waen-school-title">Bring Western Australian Education to <em>Your Institution.</em></h2>
            <div className="waen-prose">
              <p>Schools in Pakistan can explore opportunities to deliver authorised Western Australian education programmes through the School Curriculum and Standards Authority (SCSA), a statutory authority of the Government of Western Australia.</p>
              <p>Western Australia Education Network (WAEN) facilitates institutional engagement, application preparation and implementation readiness, connecting interested schools with the relevant SCSA processes.</p>
            </div>
          </div>
          <div className="waen-division">
            <Eyebrow>AFFILIATION OPPORTUNITIES</Eyebrow>
            <div>
              <h3>An Established Education Framework. <em>New Possibilities for Schools.</em></h3>
              <p>Eligible schools may explore the introduction of Western Australian education through existing campuses, new institutions or senior secondary programme expansion.</p>
              <p>Depending on programme availability and SCSA authorisation, opportunities may include:</p>
              <div className="waen-pathways">
                <div><h4>Kindergarten–Year 8</h4><p>Foundational and broad-based education.</p></div>
                <div><h4>Years 9–10</h4><p>Secondary education and preparation for senior secondary study.</p></div>
                <div><h4>Years 11–12 (WACE)</h4><p>Senior secondary courses leading towards WACE certification.</p></div>
              </div>
              <p className="waen-note"><strong>AUSMAT</strong> may be considered as a future programme option, subject to the relevant approvals and launch arrangements.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="waen-section waen-soft" id="process" aria-labelledby="waen-process-title">
        <div className="waen-container waen-division">
          <div className="waen-aside">
            <Eyebrow>THE AFFILIATION PROCESS</Eyebrow>
            <h2 id="waen-process-title">A Structured Journey from Initial Enquiry to <em>Authorization.</em></h2>
          </div>
          <div className="waen-process">
            {steps.map((step,index) => (
              <article key={step.title} className="waen-process-step">
                <span className="waen-step-label">Step {index+1}</span>
                <h3>{step.title}</h3>
                <p>{step.description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="waen-section" id="academic" aria-labelledby="waen-support-title">
        <div className="waen-container">
          <Eyebrow>IMPLEMENTATION AND ACADEMIC SUPPORT</Eyebrow>
          <h2 id="waen-support-title" className="waen-max-heading">Institutional Coordination. <em>Professional Learning.</em> Academic Standards.</h2>
          <div className="waen-two-cols">
            <article><h3>WAEN Pakistan</h3><p><strong>WAEN Pakistan</strong> facilitates initial engagement, application coordination and school establishment readiness.</p></article>
            <article><h3>SCSA International</h3><p><strong>SCSA International</strong> provides official programme onboarding, curriculum guidance and professional learning through its designated personnel and learning platforms, subject to applicable arrangements.</p></article>
          </div>
          <p className="waen-support-conclusion">This coordinated approach helps schools prepare their leadership, teaching teams and academic systems for Western Australian education delivery.</p>
          <div className="waen-cta-line">
            <div><Eyebrow>BEGIN YOUR SCHOOL&apos;S AFFILIATION JOURNEY</Eyebrow><p>Explore the opportunity to introduce Western Australian education at your institution.</p></div>
            <div className="waen-actions"><a href="#eoi" className="waen-button">Submit an Expression of Interest</a><a href="https://waen.com.au/contact-us/" target="_blank" rel="noopener noreferrer" className="waen-textlink">Contact WAEN ↗</a></div>
          </div>
        </div>
      </section>

      <section className="waen-section waen-soft" id="network" aria-labelledby="waen-network-title">
        <div className="waen-container">
          <Eyebrow>OUR SCHOOL NETWORK</Eyebrow>
          <div className="waen-intro-grid waen-network-intro">
            <h2 id="waen-network-title">Connecting Leading Schools with <em>Western Australian Education.</em></h2>
            <div className="waen-prose">
              <p>Western Australia Education Network (WAEN) is building a network of educational institutions in Pakistan committed to introducing Western Australian education and expanding internationally recognised learning pathways.</p>
              <p>Through institutional collaboration and coordination with the School Curriculum and Standards Authority (SCSA), WAEN supports participating schools in preparing for and implementing Western Australian education programmes.</p>
            </div>
          </div>
          <h3 className="waen-list-title">OUR PARTICIPATING INSTITUTIONS</h3>
          <div className="waen-school-list">
            <article className="waen-school"><div><h3>Roots IVY International Schools</h3><p>Offering Year 9 &amp; 10</p></div><div><strong>Campuses</strong><ul><li>H-8 Campus — Islamabad</li><li>DHA Phase 5 Campus — Lahore</li><li>Faisalabad Campus — Faisalabad</li></ul><p>Roots IVY International Schools offering Year 9 &amp; 10 is part of WAEN&apos;s expanding institutional network, with identified campuses across three major educational centres in Pakistan.</p></div></article>
            <article className="waen-school"><div><h3>Roots International Schools &amp; Colleges</h3><p>Offering Year 9 &amp; 10</p></div><div><strong>Campuses</strong><ul><li>Wellington Campus — Islamabad</li><li>Richmond Campus — Islamabad</li><li>EME Campus — Lahore</li></ul><p>Roots International Schools &amp; Colleges offering Year 9 &amp; 10 forms part of WAEN&apos;s school network, extending opportunities for Western Australian education across selected campuses in Islamabad and Lahore.</p></div></article>
            <article className="waen-school"><div><h3>Let&apos;s Think Learning System</h3><p>Gujranwala</p></div><div><p>Let&apos;s Think Learning System (LTLS) is a participating institution in Gujranwala, introducing the Western Australian Curriculum for Year 10 and for Senior Secondary education pathway through the Western Australian Certificate of Education (WACE).</p></div></article>
          </div>
          <div className="waen-network-end">
            <Eyebrow>EXPANDING EDUCATIONAL OPPORTUNITIES</Eyebrow>
            <h3>WAEN continues to engage with educational institutions seeking to introduce Western Australian education programmes in Pakistan.</h3>
            <p>Our network reflects a shared commitment to academic standards, structured learning progression and broader educational opportunities for students.</p>
            <h4>INTERESTED IN JOINING OUR SCHOOL NETWORK?</h4>
            <p>Explore the opportunity to become a WA Curriculum School through WAEN&apos;s institutional engagement and SCSA authorization process.</p>
            <div className="waen-actions"><a href="#affiliation" className="waen-textlink">Become a WA Curriculum School ↗</a><a href="#eoi" className="waen-button">Expression of Interest</a></div>
          </div>
        </div>
      </section>

      <section className="waen-section" id="eoi" aria-labelledby="waen-eoi-title">
        <div className="waen-container waen-form-layout">
          <div className="waen-form-intro">
            <Eyebrow>EXPRESSION OF INTEREST FORM</Eyebrow>
            <h2 id="waen-eoi-title">Expression of <em>Interest.</em></h2>
            <p>Schools interested in exploring Western Australian education programmes can prepare their information below.</p>
            <p className="waen-form-disclaimer">This demonstration form saves a local draft only. It does not transmit details or supporting documents to WAEN or SCSA.</p>
            <a href="https://waen.com.au/eoi-form/" target="_blank" rel="noopener noreferrer" className="waen-textlink">Go to WAEN official Expression of Interest page ↗</a>
          </div>
          <form className="waen-form" onSubmit={saveDraft}>
            <fieldset><legend>School information</legend><div className="waen-fields"><FormInput id="school" label="School / Institution Name" required/><label className="waen-field" htmlFor="level"><span>School Level <b>*</b></span><select id="level" name="level" required defaultValue=""><option value="" disabled>Select level</option><option>Kindergarten / Primary</option><option>Middle School</option><option>Secondary School</option><option>Senior Secondary School</option><option>Multiple Levels</option></select></label><FormInput id="city" label="City" required/><FormInput id="campusAddress" label="Campus Address" required/></div></fieldset>
            <fieldset><legend>Contact person</legend><div className="waen-fields"><FormInput id="contactName" label="Full Name" required/><FormInput id="designation" label="Role / Designation"/><FormInput id="email" label="Email Address" type="email" required/><FormInput id="phone" label="Contact Number" type="tel" required/></div></fieldset>
            <fieldset><legend>Programme of interest <b>*</b></legend><div className="waen-checks">{programmes.map(p=><label key={p}><input type="checkbox" checked={selectedProgrammes.includes(p)} onChange={()=>toggleProgramme(p)}/>{p}</label>)}</div></fieldset>
            <fieldset><legend>Additional information</legend><label className="waen-field" htmlFor="message"><span>Message / Institutional Background (optional)</span><textarea name="message" id="message" rows={4} maxLength={1500}/></label></fieldset>
            <fieldset><legend>Supporting document</legend><label className="waen-field" htmlFor="supportingDocument"><span>Upload form or supporting document (optional)</span><input id="supportingDocument" name="supportingDocument" type="file" accept=".pdf,.doc,.docx" onChange={event=>{const f=event.currentTarget.files?.[0]; setSelectedFile(f?.name ?? "");}} /></label><small>PDF, DOC or DOCX · Maximum 10 MB · The file is not uploaded by this demo.</small></fieldset>
            {status ? <p role="status" className="waen-status">{status}</p> : null}
            <div className="waen-actions"><button type="submit" className="waen-button">Download local EOI draft</button><a className="waen-textlink" href="https://waen.com.au/eoi-form/" target="_blank" rel="noopener noreferrer">Submit via official form ↗</a></div>
          </form>
        </div>
      </section>
      <footer className="waen-footer"><div className="waen-container"><span>WAEN</span><a href="https://waen.com.au/contact-us/" target="_blank" rel="noopener noreferrer">Contact WAEN ↗</a></div></footer>
    </div>
  );
}
