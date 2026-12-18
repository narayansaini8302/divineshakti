"use client";
import { useState } from "react";
import { useForm } from "react-hook-form";
import FormInput from "./FormInput";
import FormTextarea from "./FormTextarea";
import FormStatus from "./FormStatus";

export default function QuoteForm() {
  const {register,handleSubmit,watch,reset,formState:{errors}}=useForm();
  const [status,setStatus]=useState(null);const [message,setMessage]=useState("");
  const service=watch("serviceCategory");
  const onSubmit=async(data)=>{setStatus("loading");setMessage("Submitting...");try{const response=await fetch("/api/quote",{method:"POST",headers:{ "Content-Type":"application/json"},body:JSON.stringify(data)});const result=await response.json();if(!response.ok)throw new Error(result.message);setStatus("success");setMessage("Thank you. Your quote request has been submitted.");reset();}catch(error){setStatus("error");setMessage(error.message||"Unable to submit your quote request.");}};
  const fields={
    Manpower:[["Worker Category","workerCategory"],["Number of Workers","workerCount"],["Required Skills","requiredSkills"],["Deployment Date","deploymentDate"],["Contract Duration","contractDuration"]],
    "Facility Management":[["Facility Type","facilityType"],["Required Services","requiredServices"],["Approximate Area","approximateArea"],["Service Frequency","serviceFrequency"]],
    "Material Supply":[["Product Category","productCategory"],["Product Name","productName"],["Quantity","quantity"],["Delivery Location","deliveryLocation"]],
    "Trading & Procurement":[["Product or Material Details","productDetails"],["Specifications","specifications"],["Bulk Quantity","bulkQuantity"],["Delivery Location","deliveryLocation"]],
    "Forklift Rental":[["Forklift Type","forkliftType"],["Required Capacity","requiredCapacity"],["Rental Duration","rentalDuration"],["Start Date","startDate"],["Location","forkliftLocation"]],
    "Forklift Repair":[["Forklift Manufacturer","manufacturer"],["Model","model"],["Equipment Type","equipmentType"],["Problem Description","problemDescription"],["Location","repairLocation"]],
  };
  return <form onSubmit={handleSubmit(onSubmit)} className="rounded-lg border border-white/15 bg-[#2A020C] p-6 card-shadow sm:p-8"><FormStatus status={status==="loading"?null:status} message={message}/><div className="grid gap-5 sm:grid-cols-2"><FormInput label="Company Name" name="companyName" register={register} error={errors.companyName} required/><FormInput label="Contact Person" name="contactPerson" register={register} error={errors.contactPerson} required/><FormInput label="Email" name="email" type="email" register={register} error={errors.email} required/><FormInput label="Mobile Number" name="phone" register={register} error={errors.phone} required/><FormInput label="Location" name="location" register={register} error={errors.location} required/><div><label className="mb-2 block text-sm font-bold text-[var(--heading)]">Service Category *</label><select {...register("serviceCategory",{required:"Service category is required"})} className="h-12 w-full rounded-md border bg-[#1B0108] text-white placeholder:text-white/40 border-white/15 px-4 text-sm"><option value="">Select category</option>{Object.keys(fields).map(v=><option key={v}>{v}</option>)}</select>{errors.serviceCategory&&<p className="mt-1 text-xs text-rose-300">{errors.serviceCategory.message}</p>}</div>{service&&fields[service]?.map(([label,name])=>name.includes("Date")||name==="deploymentDate"?<FormInput key={name} label={label} name={name} type="date" register={register} error={errors[name]}/>:<FormInput key={name} label={label} name={name} register={register} error={errors[name]}/>)}<div className="sm:col-span-2"><FormTextarea label="Requirement Description" name="requirementDescription" register={register} error={errors.requirementDescription} required/></div></div><button disabled={status==="loading"} className="mt-6 rounded-md bg-[var(--primary)] px-6 py-3 text-sm font-bold text-white disabled:opacity-60">{status==="loading"?"Submitting...":"Submit Quote Request"}</button></form>;
}
