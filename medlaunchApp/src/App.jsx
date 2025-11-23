import React, { useState } from "react";
import jsPDF from "jspdf";
import {
  Check,
  X,
  UploadCloud,
  File,
  Trash2,
  User,
  Search,
  ChevronDown,
  ChevronUp,
} from "lucide-react";

import "./App.css";

const initialFormData = {
  step1: {
    legalEntityName: "",
    doingBusinessAs: "",
    sameAsLegal: false,
    primaryContact: {
      firstName: "",
      lastName: "",
      title: "",
      workPhone: "",
      cellPhone: "",
      email: "",
    },
    emailVerified: false,
  },
  step2: { facilityType: "" },
  step3: {
    sameAsPrimaryCEO: false,
    sameAsPrimaryDirector: false,
    sameAsPrimaryInvoicing: false,

    ceo: { firstName: "", lastName: "", phone: "", email: "" },
    director: { firstName: "", lastName: "", phone: "", email: "" },
    invoicing: { firstName: "", lastName: "", phone: "", email: "" },
    billingAddress: { street: "", city: "", state: "", zip: "" },
  },
  step4: { siteType: "", fileUploads: [] },
  step5: {
    services: {
      emergency: false,
      hospital: false,
      pediatric: false,
      pediatricICU: false,

      cardiac: false,
      openHeart: false,
      cardiacRehab: false,
      vascularLab: false,

      generalSurgery: false,
      orthopedics: false,
      neurosurgery: false,
      roboticSurgery: false,

      diagnostic: false,
      magnetic: false,
      lithotripsy: false,
    },
    standards: [],
    accreditationDate: "",
    applicationDate: "",
    thromboticDates: [],
    thrombectomyDates: [],
  },
};

const FormInput = ({ label, id, required = false, error, ...props }) => (
  <div className="form-input-wrapper">
    <label htmlFor={id} className="form-label">
      {label} {required && <span className="text-danger">*</span>}
    </label>
    <input
      id={id}
      {...props}
      className={`form-input ${error ? "input-error" : ""}`}
    />
    {error && <span className="error-text">{error}</span>}
  </div>
);

const FormRadio = ({ label, id, ...props }) => (
  <div className="form-radio-item">
    <input id={id} type="radio" {...props} className="form-radio" />
    <label htmlFor={id} className="form-radio-label">
      {label}
    </label>
  </div>
);

const FormCheckbox = ({ label, id, ...props }) => (
  <div className="form-checkbox-item">
    <input id={id} type="checkbox" {...props} className="form-checkbox" />
    <label htmlFor={id} className="form-checkbox-label">
      {label}
    </label>
  </div>
);

const MultiDateInput = ({ label, dates, onAddDate, onRemoveDate }) => {
  const [tempDate, setTempDate] = useState("");

  const handleDateChange = (e) => {
    const selectedDate = e.target.value;
    if (selectedDate) {
      if (!dates.includes(selectedDate)) {
        onAddDate(selectedDate);
      }
      setTempDate("");
    }
  };

  return (
    <div className="multi-date-wrapper">
      <label className="form-label">{label}</label>
      <div className="date-input-action">
        <input
          type="date"
          className="form-input"
          value={tempDate}
          onChange={handleDateChange}
        />
      </div>
      <div className="date-chips-container">
        {dates.map((date, idx) => (
          <div key={idx} className="date-chip">
            {date}
            <button
              type="button"
              onClick={() => onRemoveDate(date)}
              className="chip-remove"
            >
              <X size={12} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

const Step1 = ({ data, setData, errors }) => {
  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    if (type === "checkbox") setData({ ...data, [id]: checked });
    else setData({ ...data, [id]: value });
  };
  const handleContactChange = (e) => {
    const { id, value } = e.target;
    setData({
      ...data,
      primaryContact: { ...data.primaryContact, [id]: value },
    });
  };
  return (
    <div className="form-step">
      <div className="form-section">
        <h3 className="form-section-title">Identify Healthcare Organization</h3>
        <FormInput
          label="Legal Entity Name"
          id="legalEntityName"
          value={data.legalEntityName}
          onChange={handleChange}
          required
          error={errors.legalEntityName}
        />
        <FormInput
          label="Doing Business As (d/b/a) Name"
          id="doingBusinessAs"
          value={data.doingBusinessAs}
          onChange={handleChange}
          required
          error={errors.doingBusinessAs}
        />
        <FormCheckbox
          label="Same as Legal Entity Name"
          id="sameAsLegal"
          checked={data.sameAsLegal}
          onChange={handleChange}
        />
      </div>
      <div className="form-section">
        <h3 className="form-section-title">Primary Contact Information</h3>
        <div className="grid-cols-2">
          <FormInput
            label="First Name"
            id="firstName"
            value={data.primaryContact.firstName}
            onChange={handleContactChange}
            required
            error={errors.firstName}
          />
          <FormInput
            label="Last Name"
            id="lastName"
            value={data.primaryContact.lastName}
            onChange={handleContactChange}
            required
            error={errors.lastName}
          />
        </div>
        <FormInput
          label="Title"
          id="title"
          value={data.primaryContact.title}
          onChange={handleContactChange}
          required
          error={errors.title}
        />
        <div className="grid-cols-2">
          <FormInput
            label="Work Phone"
            id="workPhone"
            type="tel"
            value={data.primaryContact.workPhone}
            onChange={handleContactChange}
            required
            error={errors.workPhone}
          />
          <FormInput
            label="Cell Phone"
            id="cellPhone"
            type="tel"
            value={data.primaryContact.cellPhone}
            onChange={handleContactChange}
          />
        </div>
        <FormInput
          label="Email"
          id="email"
          type="email"
          value={data.primaryContact.email}
          onChange={handleContactChange}
          required
          error={errors.email}
        />

        <div className="email-verification-row">
          <button
            type="button"
            onClick={() => setData({ ...data, emailVerified: true })}
            className="btn btn-secondary"
          >
            Send Verification Email
          </button>
          {data.emailVerified ? (
            <span className="status-verified">
              <Check className="icon-sm" /> Verified
            </span>
          ) : (
            <span className="status-unverified">Not verified</span>
          )}
        </div>
      </div>
    </div>
  );
};

const Step2 = ({ data, setData, errors }) => (
  <div className="form-section">
    <h3 className="form-section-title">Facility and Organization Type</h3>
    <div className="form-radio-group">
      {[
        "sameAsLegal",
        "criticalAccess",
        "childrens",
        "longTerm",
        "freeStanding",
        "other",
      ].map((opt) => (
        <FormRadio
          key={opt}
          id={opt}
          label={opt}
          name="facilityType"
          value={opt}
          checked={data.facilityType === opt}
          onChange={(e) => setData({ ...data, facilityType: e.target.value })}
        />
      ))}
      {errors.facilityType && (
        <span className="error-text">{errors.facilityType}</span>
      )}
    </div>
  </div>
);

const Step3 = ({ data, setData, errors, primaryContact }) => {
  const handleChange = (section, key, val) =>
    setData({ ...data, [section]: { ...data[section], [key]: val } });

  const handleSameChange = (e) => {
    const { id, checked } = e.target;

    if (checked && primaryContact) {
      // When checkbox is checked, copy primary contact info
      if (id === "sameAsPrimaryCEO") {
        setData({
          ...data,
          sameAsPrimaryCEO: true,
          ceo: {
            firstName: primaryContact.firstName,
            lastName: primaryContact.lastName,
            phone: primaryContact.workPhone,
            email: primaryContact.email,
          },
        });
      } else if (id === "sameAsPrimaryDirector") {
        setData({
          ...data,
          sameAsPrimaryDirector: true,
          director: {
            firstName: primaryContact.firstName,
            lastName: primaryContact.lastName,
            phone: primaryContact.workPhone,
            email: primaryContact.email,
          },
        });
      } else if (id === "sameAsPrimaryInvoicing") {
        setData({
          ...data,
          sameAsPrimaryInvoicing: true,
          invoicing: {
            firstName: primaryContact.firstName,
            lastName: primaryContact.lastName,
            phone: primaryContact.workPhone,
            email: primaryContact.email,
          },
        });
      }
    } else {
      // When checkbox is unchecked, clear the fields
      if (id === "sameAsPrimaryCEO") {
        setData({
          ...data,
          sameAsPrimaryCEO: false,
          ceo: { firstName: "", lastName: "", phone: "", email: "" },
        });
      } else if (id === "sameAsPrimaryDirector") {
        setData({
          ...data,
          sameAsPrimaryDirector: false,
          director: { firstName: "", lastName: "", phone: "", email: "" },
        });
      } else if (id === "sameAsPrimaryInvoicing") {
        setData({
          ...data,
          sameAsPrimaryInvoicing: false,
          invoicing: { firstName: "", lastName: "", phone: "", email: "" },
        });
      } else {
        setData({ ...data, [id]: checked });
      }
    }
  };

  const handleAddress = (key, val) =>
    setData({
      ...data,
      billingAddress: { ...data.billingAddress, [key]: val },
    });

  return (
    <div className="form-step">
      <div className="form-section">
        <h3 className="form-section-title">Chief Executive Officer (CEO)</h3>
        <FormCheckbox
          label="Same as Primary Contact entered in Step 1"
          id="sameAsPrimaryCEO"
          checked={data.sameAsPrimaryCEO}
          onChange={handleSameChange}
        />
        {!data.sameAsPrimaryCEO && (
          <>
            <div className="grid-cols-2">
              <FormInput
                label="First Name"
                id="fnCEO"
                value={data.ceo.firstName}
                onChange={(e) =>
                  handleChange("ceo", "firstName", e.target.value)
                }
                required
                error={errors.firstNameCEO}
              />
              <FormInput
                label="Last Name"
                id="lnCEO"
                value={data.ceo.lastName}
                onChange={(e) =>
                  handleChange("ceo", "lastName", e.target.value)
                }
                required
                error={errors.lastNameCEO}
              />
            </div>
            <FormInput
              label="Phone"
              id="phCEO"
              value={data.ceo.phone}
              onChange={(e) => handleChange("ceo", "phone", e.target.value)}
              required
              error={errors.phoneCEO}
            />
            <FormInput
              label="Email"
              id="emCEO"
              value={data.ceo.email}
              onChange={(e) => handleChange("ceo", "email", e.target.value)}
              required
              error={errors.emailCEO}
            />
          </>
        )}
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Director of Quality</h3>
        <FormCheckbox
          label="Same as Primary Contact entered in Step 1"
          id="sameAsPrimaryDirector"
          checked={data.sameAsPrimaryDirector}
          onChange={handleSameChange}
        />
        {!data.sameAsPrimaryDirector && (
          <>
            <div className="grid-cols-2">
              <FormInput
                label="First Name"
                id="fnDir"
                value={data.director.firstName}
                onChange={(e) =>
                  handleChange("director", "firstName", e.target.value)
                }
                required
                error={errors.firstNameDirector}
              />
              <FormInput
                label="Last Name"
                id="lnDir"
                value={data.director.lastName}
                onChange={(e) =>
                  handleChange("director", "lastName", e.target.value)
                }
                required
                error={errors.lastNameDirector}
              />
            </div>
            <FormInput
              label="Phone"
              id="phDir"
              value={data.director.phone}
              onChange={(e) =>
                handleChange("director", "phone", e.target.value)
              }
              required
              error={errors.phoneDirector}
            />
            <FormInput
              label="Email"
              id="emDir"
              value={data.director.email}
              onChange={(e) =>
                handleChange("director", "email", e.target.value)
              }
              required
              error={errors.emailDirector}
            />
          </>
        )}
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Invoicing Contact</h3>
        <FormCheckbox
          label="Same as Primary Contact entered in Step 1"
          id="sameAsPrimaryInvoicing"
          checked={data.sameAsPrimaryInvoicing}
          onChange={handleSameChange}
        />
        {!data.sameAsPrimaryInvoicing && (
          <>
            <div className="grid-cols-2">
              <FormInput
                label="First Name"
                id="fnInv"
                value={data.invoicing.firstName}
                onChange={(e) =>
                  handleChange("invoicing", "firstName", e.target.value)
                }
                required
                error={errors.firstNameInvoicing}
              />
              <FormInput
                label="Last Name"
                id="lnInv"
                value={data.invoicing.lastName}
                onChange={(e) =>
                  handleChange("invoicing", "lastName", e.target.value)
                }
                required
                error={errors.lastNameInvoicing}
              />
            </div>
            <FormInput
              label="Phone"
              id="phInv"
              value={data.invoicing.phone}
              onChange={(e) =>
                handleChange("invoicing", "phone", e.target.value)
              }
              required
              error={errors.phoneInvoicing}
            />
            <FormInput
              label="Email"
              id="emInv"
              value={data.invoicing.email}
              onChange={(e) =>
                handleChange("invoicing", "email", e.target.value)
              }
              required
              error={errors.emailInvoicing}
            />
          </>
        )}
      </div>

      <div className="form-section">
        <h3 className="form-section-title">Billing Address</h3>
        <FormInput
          label="Street Address"
          id="street"
          value={data.billingAddress.street}
          onChange={(e) => handleAddress("street", e.target.value)}
          required
          error={errors.street}
        />
        <div className="grid-cols-3">
          <FormInput
            label="City"
            id="city"
            value={data.billingAddress.city}
            onChange={(e) => handleAddress("city", e.target.value)}
            required
            error={errors.city}
          />
          <div className="form-input-wrapper">
            <label className="form-label">
              State <span className="text-danger">*</span>
            </label>
            <select
              className="form-input"
              value={data.billingAddress.state}
              onChange={(e) => handleAddress("state", e.target.value)}
            >
              <option value="">Select</option>
              <option value="CA">California</option>
              <option value="NY">New York</option>
            </select>
          </div>
          <FormInput
            label="ZIP Code"
            id="zip"
            value={data.billingAddress.zip}
            onChange={(e) => handleAddress("zip", e.target.value)}
            required
            error={errors.zip}
          />
        </div>
      </div>
    </div>
  );
};

const Step4 = ({ data, setData }) => {
  const handleFileChange = (e) => {
    if (e.target.files)
      setData({
        ...data,
        fileUploads: [...data.fileUploads, ...Array.from(e.target.files)],
      });
  };
  const removeFile = (file) => {
    setData({
      ...data,
      fileUploads: data.fileUploads.filter((f) => f !== file),
    });
  };
  return (
    <div className="form-step">
      <div className="form-section-clean">
        <h3 className="form-section-title">
          Do you have multiple sites or locations?
        </h3>
        <div className="step4-options-grid">
          <button
            type="button"
            onClick={() => setData({ ...data, siteType: "single" })}
            className={`site-type-btn ${
              data.siteType === "single" ? "selected" : ""
            }`}
          >
            <span className="site-type-title">Single Location</span>
            <span className="site-type-desc">
              An approval from one facility only
            </span>
          </button>
          <button
            type="button"
            onClick={() => setData({ ...data, siteType: "multiple" })}
            className={`site-type-btn ${
              data.siteType === "multiple" ? "selected" : ""
            }`}
          >
            <span className="site-type-title">Multiple Locations</span>
            <span className="site-type-desc">
              We have multiple locations or practical locations
            </span>
          </button>
        </div>
      </div>
      <div className="form-section-clean">
        <h3 className="form-section-title" style={{ marginBottom: "1rem" }}>
          How would you like to add your site information?
        </h3>
        <div className="site-upload-method">
          <span className="site-type-title">Upload CSV / Excel</span>
          <span className="site-type-desc">
            Upload a spreadsheet with all site information
          </span>
        </div>
      </div>
      <div className="form-section-sm">
        <div className="file-upload-box">
          <UploadCloud className="icon-lg text-gray-400" />
          <p className="file-upload-title">Upload Site Information</p>
          <input type="file" multiple onChange={handleFileChange} />
        </div>
      </div>
      {data.fileUploads.length > 0 && (
        <div className="form-section-sm">
          <h4 className="form-section-title-sm">Uploaded</h4>
          <ul className="uploaded-file-list">
            {data.fileUploads.map((file, i) => (
              <li key={i} className="uploaded-file-item">
                <div className="file-info">
                  <File className="icon-md text-blue-500" />
                  <p className="file-name">{file.name}</p>
                </div>
                <button
                  type="button"
                  onClick={() => removeFile(file)}
                  className="delete-file-btn"
                >
                  <Trash2 className="icon-sm" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};

const Step5 = ({ data, setData }) => {
  const handleServiceChange = (e) =>
    setData({
      ...data,
      services: { ...data.services, [e.target.id]: e.target.checked },
    });
  const handleStandardChange = (e) => {
    if (e.target.value && !data.standards.includes(e.target.value))
      setData({ ...data, standards: [...data.standards, e.target.value] });
  };
  const removeStandard = (std) =>
    setData({ ...data, standards: data.standards.filter((s) => s !== std) });
  const handleDateChange = (e) =>
    setData({ ...data, [e.target.id]: e.target.value });
  const addThromboticDate = (date) =>
    setData({ ...data, thromboticDates: [...data.thromboticDates, date] });
  const removeThromboticDate = (date) =>
    setData({
      ...data,
      thromboticDates: data.thromboticDates.filter((d) => d !== date),
    });
  const addThrombectomyDate = (date) =>
    setData({ ...data, thrombectomyDates: [...data.thrombectomyDates, date] });
  const removeThrombectomyDate = (date) =>
    setData({
      ...data,
      thrombectomyDates: data.thrombectomyDates.filter((d) => d !== date),
    });

  return (
    <div className="form-step-large">
      <div className="form-section-clean">
        <h3 className="form-section-title">Service Offering</h3>
        <div className="services-grid-layout">
          <div className="service-card">
            <h4 className="service-card-title">Emergency & Critical Care</h4>
            <div className="checkbox-group">
              <FormCheckbox
                id="emergency"
                label="Emergency Dept"
                checked={data.services.emergency}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="hospital"
                label="Neonatal ICU"
                checked={data.services.hospital}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="pediatric"
                label="Pediatric Intensive Care"
                checked={data.services.pediatric}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="pediatricICU"
                label="Pediatric ICU Garden"
                checked={data.services.pediatricICU}
                onChange={handleServiceChange}
              />
            </div>
          </div>

          <div className="service-card">
            <h4 className="service-card-title">Cardiac Services</h4>
            <div className="checkbox-group">
              <FormCheckbox
                id="cardiac"
                label="Cardiac Lab"
                checked={data.services.cardiac}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="openHeart"
                label="Open Heart"
                checked={data.services.openHeart}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="cardiacRehab"
                label="Cardiac Rehab"
                checked={data.services.cardiacRehab}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="vascularLab"
                label="Vascular Lab"
                checked={data.services.vascularLab}
                onChange={handleServiceChange}
              />
            </div>
          </div>

          <div className="service-card">
            <h4 className="service-card-title">Surgical Services</h4>
            <div className="checkbox-group">
              <FormCheckbox
                id="generalSurgery"
                label="General Surgery"
                checked={data.services.generalSurgery}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="orthopedics"
                label="Orthopedics"
                checked={data.services.orthopedics}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="neurosurgery"
                label="Neurosurgery"
                checked={data.services.neurosurgery}
                onChange={handleServiceChange}
              />
              <FormCheckbox
                id="roboticSurgery"
                label="Robotic Surgery"
                checked={data.services.roboticSurgery}
                onChange={handleServiceChange}
              />
            </div>
          </div>
        </div>
      </div>

      <div className="form-section-clean">
        <h3 className="form-section-title">Standards</h3>
        <select onChange={handleStandardChange} className="form-input">
          <option value="">Select</option>
          <option>Accred-1</option>
          <option>Accred-2</option>
        </select>
        <div className="tag-list">
          {data.standards.map((s) => (
            <span key={s} className="tag-item-pill">
              {s}
              <button
                onClick={() => removeStandard(s)}
                className="tag-remove-btn-pill"
              >
                <X size={12} />
              </button>
            </span>
          ))}
        </div>
      </div>

      <div className="form-section-clean">
        <div className="grid-cols-2">
          <FormInput
            label="Expiration Date"
            id="accreditationDate"
            type="date"
            value={data.accreditationDate}
            onChange={handleDateChange}
          />
          <FormInput
            label="Application Date"
            id="applicationDate"
            type="date"
            value={data.applicationDate}
            onChange={handleDateChange}
          />
        </div>
        <div className="mt-6">
          <MultiDateInput
            label="Thrombotic Dates"
            dates={data.thromboticDates}
            onAddDate={addThromboticDate}
            onRemoveDate={removeThromboticDate}
          />
        </div>
        <div className="mt-6">
          <MultiDateInput
            label="Thrombectomy Dates"
            dates={data.thrombectomyDates}
            onAddDate={addThrombectomyDate}
            onRemoveDate={removeThrombectomyDate}
          />
        </div>
      </div>
    </div>
  );
};

const ReviewSection = ({ title, children, onEdit, step }) => {
  const [isOpen, setIsOpen] = useState(true);
  return (
    <div className={`review-section blue-header ${isOpen ? "open" : ""}`}>
      <div className="review-section-header" onClick={() => setIsOpen(!isOpen)}>
        <div
          className="flex"
          style={{ display: "flex", alignItems: "center", gap: "0.75rem" }}
        >
          {isOpen ? (
            <ChevronUp className="icon-sm" />
          ) : (
            <ChevronDown className="icon-sm" />
          )}
          <h3 className="review-section-title">{title}</h3>
        </div>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onEdit(step);
          }}
          className="link-button-light"
        >
          Edit
        </button>
      </div>
      {isOpen && <div className="review-section-content">{children}</div>}
    </div>
  );
};

const ReviewCard = ({ label, children }) => (
  <div className="review-card">
    {label && (
      <span
        className="review-card-label"
        style={{
          fontSize: "0.85rem",
          fontWeight: 700,
          marginBottom: "0.5rem",
          color: "#1f2937",
        }}
      >
        {label}
      </span>
    )}
    {children}
  </div>
);

const ReviewRow = ({ label, value }) => (
  <div
    style={{
      display: "flex",
      flexDirection: "column",
      marginBottom: "0.25rem",
    }}
  >
    {label && (
      <span style={{ fontSize: "0.75rem", color: "#6b7280", fontWeight: 600 }}>
        {label}
      </span>
    )}
    <span style={{ fontSize: "0.9rem", color: "#1f2937", fontWeight: 500 }}>
      {value || "-"}
    </span>
  </div>
);

const ReviewItem = ({ label, value, children }) => (
  <div className="review-item">
    <span className="review-item-label">{label}</span>
    <div className="review-item-value">{children || value || "-"}</div>
  </div>
);

const Step6 = ({ data, setStep }) => {
  const [isCertified, setIsCertified] = useState(false);
  const handleDownloadPDF = () => {
    const doc = new jsPDF();
    doc.text("Application", 10, 10);
    doc.save("DNV_App.pdf");
  };
  const handleExportCSV = () => {
    alert("Exporting CSV...");
  };

  const selectedServices = Object.keys(data.step5.services).filter(
    (k) => data.step5.services[k]
  );

  return (
    <div className="form-step">
      <ReviewSection title="Hospital Information" onEdit={setStep} step={1}>
        <ReviewItem
          label="Legal Entity Name"
          value={data.step1.legalEntityName}
        />
        <ReviewItem
          label="Doing Business As"
          value={data.step1.doingBusinessAs}
        />
      </ReviewSection>

      <ReviewSection title="Primary Contact" onEdit={setStep} step={1}>
        <ReviewItem
          label="Name"
          value={`${data.step1.primaryContact.firstName} ${data.step1.primaryContact.lastName}`}
        />
        <ReviewItem label="Title" value={data.step1.primaryContact.title} />
        <ReviewItem label="Phone" value={data.step1.primaryContact.workPhone} />
        <ReviewItem label="Email" value={data.step1.primaryContact.email} />
      </ReviewSection>

      <ReviewSection title="Facility Details" onEdit={setStep} step={2}>
        <ReviewItem label="Facility Type" value={data.step2.facilityType} />
      </ReviewSection>

      <ReviewSection title="Leadership Contacts" onEdit={setStep} step={3}>
        <ReviewCard label="CEO">
          <ReviewRow
            label=""
            value={`${data.step3.ceo.firstName} ${data.step3.ceo.lastName}`}
          />
          <ReviewRow label="Phone:" value={data.step3.ceo.phone} />
          <ReviewRow label="Email:" value={data.step3.ceo.email} />
        </ReviewCard>
        <ReviewCard label="Director of Quality">
          <ReviewRow
            label=""
            value={`${data.step3.director.firstName} ${data.step3.director.lastName}`}
          />
          <ReviewRow label="Phone:" value={data.step3.director.phone} />
          <ReviewRow label="Email:" value={data.step3.director.email} />
        </ReviewCard>
        <ReviewCard label="Invoicing Contact">
          <ReviewRow
            label=""
            value={`${data.step3.invoicing.firstName} ${data.step3.invoicing.lastName}`}
          />
          <ReviewRow label="Phone:" value={data.step3.invoicing.phone} />
          <ReviewRow label="Email:" value={data.step3.invoicing.email} />
          <ReviewRow
            label="Billing Address:"
            value={`${data.step3.billingAddress.street}, ${data.step3.billingAddress.city}, ${data.step3.billingAddress.state} ${data.step3.billingAddress.zip}`}
          />
        </ReviewCard>
      </ReviewSection>

      <ReviewSection title="Site Information" onEdit={setStep} step={4}>
        <ReviewItem
          label="Site Configuration"
          value={
            data.step4.siteType === "multiple"
              ? "Multiple Locations"
              : "Single Location"
          }
        />
        <ReviewItem label="Input Method" value="File Upload" />
        {data.step4.fileUploads.map((file, i) => (
          <ReviewCard key={i}>
            <div
              style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}
            >
              <File className="icon-md text-blue-500" />
              <span style={{ fontWeight: 600 }}>{file.name}</span>
            </div>
            <span style={{ fontSize: "0.8rem", color: "#6b7280" }}>
              File uploaded
            </span>
          </ReviewCard>
        ))}
      </ReviewSection>

      <ReviewSection
        title="Services & Certifications"
        onEdit={setStep}
        step={5}
      >
        <ReviewItem label="Services Provided">
          <div className="review-chips-container">
            {selectedServices.length > 0
              ? selectedServices.map((s) => (
                  <span key={s} className="review-chip">
                    {s}
                  </span>
                ))
              : "-"}
          </div>
        </ReviewItem>
        <ReviewItem label="Standards to Apply">
          <div className="review-chips-container">
            {data.step5.standards.length > 0
              ? data.step5.standards.map((s) => (
                  <span key={s} className="review-chip">
                    {s}
                  </span>
                ))
              : "-"}
          </div>
        </ReviewItem>
        <ReviewItem
          label="Date of Application"
          value={data.step5.applicationDate}
        />
        <ReviewItem
          label="Expiration Date"
          value={data.step5.accreditationDate}
        />
        <ReviewItem label="Dates of last twenty-five thrombotic administrations">
          <div className="review-date-list">
            {data.step5.thromboticDates.length > 0
              ? data.step5.thromboticDates.join(", ")
              : "-"}
          </div>
        </ReviewItem>
        <ReviewItem label="Dates of last fifteen thrombectomies">
          <div className="review-date-list">
            {data.step5.thrombectomyDates.length > 0
              ? data.step5.thrombectomyDates.join(", ")
              : "-"}
          </div>
        </ReviewItem>
      </ReviewSection>

      <div className="ready-submit-container">
        <h3 className="form-section-title">Ready to Submit?</h3>
        <div className="certify-checkbox">
          <input
            type="checkbox"
            id="certify"
            checked={isCertified}
            onChange={(e) => setIsCertified(e.target.checked)}
            style={{ marginTop: "0.2rem" }}
          />
          <label
            htmlFor="certify"
            style={{ fontSize: "0.9rem", color: "#374151" }}
          >
            I certify that all information provided is accurate and complete to
            the best of my knowledge
          </label>
        </div>
        <p className="disclaimer-text">
          By submitting this form, you agree to our terms and conditions. DNV
          will review your application and contact you within 2-3 business days.
        </p>
        <div className="action-buttons-row">
          <button
            type="button"
            onClick={handleDownloadPDF}
            className="btn-action"
          >
            Download as PDF
          </button>
          <button
            type="button"
            onClick={handleExportCSV}
            className="btn-action"
          >
            Export to CSV
          </button>
        </div>
      </div>
    </div>
  );
};

const Stepper = ({ currentStep }) => {
  const steps = [
    "DNV Quote Request",
    "Facility Details",
    "Leadership Contacts",
    "Site Information",
    "Services & Certifications",
    "Review & Submit",
  ];
  return (
    <nav className="stepper-nav-container">
      <ol className="stepper-bar-list">
        {steps.map((name, i) => {
          const stepNum = i + 1;
          const isActiveOrCompleted = stepNum <= currentStep;
          return (
            <li
              key={name}
              className={`stepper-bar-item ${
                isActiveOrCompleted ? "active" : ""
              }`}
            >
              <div className="stepper-bar-line"></div>
              <span className="stepper-bar-label">{name}</span>
            </li>
          );
        })}
      </ol>
    </nav>
  );
};

export default function App() {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});

  const totalSteps = 6;
  const stepTitles = [
    "DNV Quote Request",
    "Facility Details",
    "Leadership Contacts",
    "Site Information",
    "Services & Certifications",
    "Review & Submit",
  ];

  const validateStep = (step) => {
    const { step1, step2, step3 } = formData;
    const newErrors = {};
    if (step === 1) {
      if (!step1.legalEntityName.trim()) newErrors.legalEntityName = "Required";
      if (!step1.doingBusinessAs.trim()) newErrors.doingBusinessAs = "Required";
      if (!step1.primaryContact.firstName.trim())
        newErrors.firstName = "Required";
      if (!step1.primaryContact.lastName.trim())
        newErrors.lastName = "Required";
      if (!step1.primaryContact.email.trim()) newErrors.email = "Required";
    }
    if (step === 2 && !step2.facilityType)
      newErrors.facilityType = "Select a Facility Type";
    if (step === 3) {
      if (!step3.sameAsPrimaryCEO && !step3.ceo.firstName)
        newErrors.firstNameCEO = "Required";
      if (!step3.billingAddress.street) newErrors.street = "Required";
    }
    return newErrors;
  };

  const handleNext = () => {
    const err = validateStep(currentStep);
    if (Object.keys(err).length > 0) {
      setErrors(err);
      return;
    }
    setErrors({});
    if (currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
      window.scrollTo(0, 0);
    }
  };
  const handlePrevious = () => {
    setErrors({});
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo(0, 0);
    }
  };
  const handleSave = () => {
    console.log("Saved", formData);
    alert("Saved!");
  };
  const handleSubmit = () => {
    console.log("Submitted", formData);
    alert("Submitted!");
  };

  const renderStep = () => {
    if (currentStep === 1)
      return (
        <Step1
          data={formData.step1}
          setData={(d) => setFormData({ ...formData, step1: d })}
          errors={errors}
        />
      );
    if (currentStep === 2)
      return (
        <Step2
          data={formData.step2}
          setData={(d) => setFormData({ ...formData, step2: d })}
          errors={errors}
        />
      );
    if (currentStep === 3)
      return (
        <Step3
          data={formData.step3}
          setData={(d) => setFormData({ ...formData, step3: d })}
          errors={errors}
          primaryContact={formData.step1.primaryContact}
        />
      );
    if (currentStep === 4)
      return (
        <Step4
          data={formData.step4}
          setData={(d) => setFormData({ ...formData, step4: d })}
        />
      );
    if (currentStep === 5)
      return (
        <Step5
          data={formData.step5}
          setData={(d) => setFormData({ ...formData, step5: d })}
        />
      );
    if (currentStep === 6)
      return <Step6 data={formData} setStep={setCurrentStep} />;
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <div className="header-content">
          <div className="header-logo">
            <span className="logo-text">DNV Healthcare</span>
          </div>
          <div className="user-info">
            <span className="user-name">Customer Name</span>
            <span className="user-avatar">CN</span>
          </div>
        </div>
      </header>
      <button className="support-chat-btn">
        <User className="icon-sm" /> Support Chat
      </button>
      <main className="main-content">
        <div className="stepper-container">
          <div className="stepper-header">
            <h1 className="stepper-title">{stepTitles[currentStep - 1]}</h1>
            <span className="step-counter">
              Step {currentStep} of {totalSteps}
            </span>
          </div>
          <Stepper currentStep={currentStep} />
        </div>
        <div className="form-content-container">
          <form onSubmit={(e) => e.preventDefault()}>{renderStep()}</form>
        </div>
        <div className="form-footer">
          <div>
            {currentStep === 1 ? (
              <button type="button" className="btn btn-outline">
                Exit
              </button>
            ) : (
              <button
                type="button"
                onClick={handlePrevious}
                className="btn btn-outline"
              >
                Previous
              </button>
            )}
          </div>
          <div className="footer-actions-right">
            <button
              type="button"
              onClick={handleSave}
              className="btn btn-secondary"
            >
              Save
            </button>
            {currentStep === totalSteps ? (
              <button
                type="button"
                onClick={handleSubmit}
                className="btn btn-primary"
              >
                Submit Application
              </button>
            ) : (
              <button
                type="button"
                onClick={handleNext}
                className="btn btn-primary"
              >
                Continue
              </button>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
