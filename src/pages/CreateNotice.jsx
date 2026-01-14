import React, { useState, useEffect, useRef } from "react";
import { useForm } from "react-hook-form";
import { FiUploadCloud } from "react-icons/fi";
import { IoAttachOutline, IoClose } from "react-icons/io5";
import { IoIosArrowDown } from "react-icons/io";
import { MdAdd, MdArrowBackIosNew, MdCheck } from "react-icons/md";
import { Link, useNavigate } from "react-router";

const CreateNotice = () => {
    const [uploadedFile, setUploadedFile] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [showSuccessModal, setShowSuccessModal] = useState(false);
    const [modalType, setModalType] = useState(""); // "published" or "draft"
    const [publishedNoticeTitle, setPublishedNoticeTitle] = useState("");
    const [isSubmitting, setIsSubmitting] = useState(false); // ✅ New state for loading
    const [submitStatus, setSubmitStatus] = useState(""); // "publishing" or "drafting"
    const dateInputRef = useRef(null);
    const navigate = useNavigate();

    const noticeOptions = [
        "Warning / Disciplinary",
        "Performance Improvement",
        "Appreciation / Recognition",
        "Attendance / Leave Issue",
        "Payroll / Compensation",
        "Contract / Role Update",
        "Advisory / Personal Reminder",
    ];

    const {
        register,
        watch,
        setValue,
        reset,
        handleSubmit,
        formState: { errors },
    } = useForm({
        defaultValues: {
            noticeType: "",
            targetDepartment: "individual",
            noticeTitle: "",
            employeeName: "",
            publishDate: "",
            file: null,
            employeeID: "",
            employeePosition: "",
        },
    });

    const selectedTarget = watch("targetDepartment") || "individual";
    const isIndividual = selectedTarget === "individual";
    const selectedEmployeeId = watch("employeeID");

    // Fetch employees
    useEffect(() => {
        fetch("http://localhost:5203/employees")
            .then((res) => res.json())
            .then((data) => setEmployees(data))
            .catch((err) => console.error(err));
    }, []);

    // Auto-fill employee name and position
    useEffect(() => {
        if (selectedEmployeeId) {
            const emp = employees.find((e) => e.employeeId === selectedEmployeeId);
            if (emp) {
                setValue("employeeName", emp.employeeName);
                setValue("employeePosition", emp.employeeDepartment);
            } else {
                setValue("employeeName", "");
                setValue("employeePosition", "");
            }
        }
    }, [selectedEmployeeId, employees, setValue]);

    // Form submission
    const onSubmit = async (data, status) => {
        setIsSubmitting(true);
        setSubmitStatus(status === "Published" ? "publishing" : "drafting");
        
        const formData = new FormData();
        formData.append("targetDepartment", data.targetDepartment);
        formData.append("noticeTitle", data.noticeTitle);
        formData.append("employeeName", data.employeeName);
        formData.append("publishDate", data.publishDate);
        formData.append("noticeType", data.noticeType);
        formData.append("employeeID", data.employeeID);
        formData.append("employeePosition", data.employeePosition);
        formData.append("status", status);

        // ✅ Append file properly
        if (uploadedFile) {
            formData.append("file", uploadedFile);
        }

        try {
            const response = await fetch("http://localhost:5203/notices", {
                method: "POST",
                body: formData,
            });

            if (response.ok) {
                setPublishedNoticeTitle(data.noticeTitle);
                setModalType(status === "Published" ? "published" : "draft");
                setShowSuccessModal(true);
                
                // Reset form after successful submission
                reset();
                setUploadedFile(null);
            } else {
                console.error("Failed to save notice");
            }
        } catch (err) {
            console.error(err);
        } finally {
            setIsSubmitting(false);
            setSubmitStatus("");
        }
    };

    const handleCloseModal = () => {
        setShowSuccessModal(false);
    };

    const handleViewNotice = () => {
        setShowSuccessModal(false);
        navigate("/notice-board");
    };

    const handleCreateAnother = () => {
        setShowSuccessModal(false);
        // Form is already reset, no need to reset again
    };

    return (
        <div>
            {/* Success Modal */}
            {showSuccessModal && (
                <div className="fixed inset-0 bg-transparent bg-opacity-50 flex items-center justify-center z-50 p-4">
                    <div
                        className="bg-white rounded-lg shadow-lg"
                        style={{
                            width: "500px",
                            maxWidth: "90vw",
                            borderRadius: "8px",
                            border: "0.5px solid #9096B1"
                        }}
                    >
                        {/* Modal Content */}
                        <div
                            className="flex flex-col items-center justify-center p-6"
                            style={{
                                gap: "32px"
                            }}
                        >
                            {/* Success Circle - Different color for draft */}
                            <div
                                className="flex items-center justify-center rounded-full"
                                style={{
                                    width: "80px",
                                    height: "80px",
                                    backgroundColor: modalType === "published" ? "#10B981" : "#3B82F6"
                                }}
                            >
                                <MdCheck className="text-white" size={40} />
                            </div>

                            {/* Success Message */}
                            <div className="text-center space-y-4">
                                <h2
                                    className="font-medium"
                                    style={{
                                        fontFamily: "Inter",
                                        fontSize: "28px",
                                        lineHeight: "36px",
                                        color: "#1A1F3C"
                                    }}
                                >
                                    {modalType === "published" ? "Notice Published Successfully" : "Draft Saved Successfully"}
                                </h2>

                                <p
                                    className="text-center px-4"
                                    style={{
                                        fontFamily: "Inter",
                                        fontSize: "16px",
                                        lineHeight: "26px",
                                        color: "#232948"
                                    }}
                                >
                                    {modalType === "published" 
                                        ? `Your notice "${publishedNoticeTitle}" has been published and is now visible to all selected departments.`
                                        : `Your notice "${publishedNoticeTitle}" has been saved as draft. You can publish it later from the drafts section.`
                                    }
                                </p>
                            </div>

                            {/* Buttons */}
                            <div className="flex gap-3 mt-6">
                                {modalType === "published" ? (
                                    <button
                                        type="button"
                                        onClick={handleViewNotice}
                                        className="w-[140px] h-[44px] rounded-[56px] border border-[#3B82F6] px-5 py-2 text-[#3B82F6] bg-white hover:bg-[#3B82F6] hover:text-white transition-colors duration-300 cursor-pointer"
                                    >
                                        View Notice
                                    </button>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleViewNotice}
                                        className="w-[140px] h-[44px] rounded-[56px] border border-[#3B82F6] px-5 py-2 text-[#3B82F6] bg-white hover:bg-[#3B82F6] hover:text-white transition-colors duration-300 cursor-pointer"
                                    >
                                        View Drafts
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={handleCreateAnother}
                                    className="w-[170px] h-[44px] rounded-[56px] border border-[#F95524] px-4 py-2 text-[#F95524] bg-white hover:bg-[#F95524] hover:text-white transition-colors duration-300 cursor-pointer flex items-center justify-center gap-2"
                                >
                                    <MdAdd className="text-lg" />
                                    Create Another
                                </button>
                                
                                <button
                                    type="button"
                                    onClick={handleCloseModal}
                                    className="w-[100px] h-[44px] rounded-[56px] border border-[#232948] px-5 py-2 text-[#232948] bg-white hover:bg-[#232948] hover:text-white transition-colors duration-300 cursor-pointer"
                                >
                                    Close
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="flex gap-4 items-center mb-8">
                <Link to="/notice-board" className="py-2 px-3 border border-[#9CA3AF] rounded-lg">
                    <MdArrowBackIosNew />
                </Link>
                <div className="text-[#232948] font-medium text-[20px]">Create a Notice</div>
            </div>

            {/* ✅ Add enctype="multipart/form-data" */}
            <form
                onSubmit={handleSubmit((data) => onSubmit(data, "Published"))}
                encType="multipart/form-data"
            >
                <div className="bg-white rounded-xl border border-[#E6E8F0] font-['Inter']">
                    <div className="px-6 py-4 rounded-t-xl bg-[#FAFAFD] border-b border-[#E6E8F0] text-[16px] font-medium text-[#1A1F3C]">
                        Please fill in the details below
                    </div>

                    <div className="p-6 space-y-6">
                        {/* Target Department */}
                        <div className="bg-[#F7F8FC] rounded-lg p-4 space-y-2">
                            <label className="text-[14px] text-[#232948]">
                                <span className="text-red-500">*</span> Target Department(s) or Individual
                            </label>
                            <div className="relative">
                                <select
                                    {...register("targetDepartment", { required: "Select target" })}
                                    className="w-full h-[44px] px-4 pr-10 border border-[#B9BEDC] rounded-md text-[14px] text-[#0A84FF] bg-[#F7F8FC] appearance-none focus:outline-none"
                                >
                                    <option value="individual">Individual</option>
                                    <option value="all">All Departments</option>
                                    <option value="Finance">Finance</option>
                                    <option value="Sales Team">Sales Team</option>
                                    <option value="Web Team">Web Team</option>
                                    <option value="Database Team">Database Team</option>
                                    <option value="Admin">Admin</option>
                                    <option value="HR">HR</option>
                                </select>
                                <IoIosArrowDown className="absolute right-4 top-1/2 -translate-y-1/2 text-[#8C92AF]" />
                            </div>
                            {errors.targetDepartment && (
                                <p className="text-red-500 text-sm">{errors.targetDepartment.message}</p>
                            )}
                        </div>

                        {/* Notice Title */}
                        <div className="space-y-2">
                            <label className="text-[14px] text-[#232948]">
                                <span className="text-red-500">*</span> Notice Title
                            </label>
                            <input
                                type="text"
                                placeholder="Write the Title of Notice"
                                {...register("noticeTitle", { required: "Notice title is required" })}
                                className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md text-[14px] focus:outline-none"
                            />
                            {errors.noticeTitle && <p className="text-red-500 text-sm">{errors.noticeTitle.message}</p>}
                        </div>

                        {/* Employee Info */}
                        {isIndividual && (
                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="space-y-2">
                                    <label className="text-[14px] text-[#232948]">
                                        <span className="text-red-500">*</span> Employee ID
                                    </label>
                                    <select
                                        {...register("employeeID", { required: "Employee ID required" })}
                                        className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md appearance-none focus:outline-none"
                                    >
                                        <option value="">Select Employee ID</option>
                                        {employees.map((e) => (
                                            <option key={e._id} value={e.employeeId}>
                                                {e.employeeId} - {e.employeeName}
                                            </option>
                                        ))}
                                    </select>
                                    {errors.employeeID && <p className="text-red-500 text-sm">{errors.employeeID.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[14px] text-[#232948]">
                                        <span className="text-red-500">*</span> Employee Name
                                    </label>
                                    <input
                                        type="text"
                                        {...register("employeeName", { required: "Employee name required" })}
                                        className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md text-[14px] focus:outline-none"
                                        readOnly
                                    />
                                    {errors.employeeName && <p className="text-red-500 text-sm">{errors.employeeName.message}</p>}
                                </div>

                                <div className="space-y-2">
                                    <label className="text-[14px] text-[#232948]">
                                        <span className="text-red-500">*</span> Position
                                    </label>
                                    <input
                                        type="text"
                                        {...register("employeePosition", { required: "Position required" })}
                                        className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md text-[14px] focus:outline-none"
                                        readOnly
                                    />
                                    {errors.employeePosition && <p className="text-red-500 text-sm">{errors.employeePosition.message}</p>}
                                </div>
                            </div>
                        )}

                        {/* Notice Type & Publish Date */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="space-y-2">
                                <label className="text-[14px] text-[#232948]">
                                    <span className="text-red-500">*</span> Notice Type
                                </label>
                                <select
                                    {...register("noticeType", { required: "Select notice type" })}
                                    className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md text-[14px] text-[#8C92AF] appearance-none"
                                >
                                    <option value="">Select Notice Type</option>
                                    {noticeOptions.map((opt) => (
                                        <option key={opt} value={opt}>
                                            {opt}
                                        </option>
                                    ))}
                                </select>
                                {errors.noticeType && <p className="text-red-500 text-sm">{errors.noticeType.message}</p>}
                            </div>

                            <div className="space-y-2">
                                <label className="text-[14px] text-[#232948]">
                                    <span className="text-red-500">*</span> Publish Date
                                </label>
                                <input
                                    type="date"
                                    {...register("publishDate", { required: "Publish date required" })}
                                    className="w-full h-[44px] px-4 border border-[#B9BEDC] rounded-md appearance-none focus:outline-none"
                                />
                                {errors.publishDate && (
                                    <p className="text-red-500 text-sm">{errors.publishDate.message}</p>
                                )}
                            </div>
                        </div>

                        {/* File Upload */}
                        <div className="border border-dashed border-[#10B981] rounded-lg p-6 flex flex-col items-center justify-center text-center space-y-3 relative">
                            <FiUploadCloud className="text-[36px] text-[#10B981]" />
                            <p className="text-[14px] text-[#6B7280]">
                                <span className="text-[#10B981] font-medium">Upload</span> nominee profile image or drag and drop.
                                <br />
                                Accepted File Type: jpg, jpeg, png, pdf, doc, docx
                            </p>
                            <input
                                type="file"
                                accept=".jpg,.jpeg,.png,.pdf,.doc,.docx"
                                onChange={(e) => {
                                    setUploadedFile(e.target.files[0]); // ✅ store the actual File
                                    setValue("file", e.target.files);
                                }}
                                className="absolute opacity-0 w-full h-full cursor-pointer"
                            />
                        </div>

                        {uploadedFile && (
                            <div className="flex items-center gap-3 bg-[#F7F8FC] w-fit px-4 py-2 rounded-full text-[14px]">
                                <IoAttachOutline />
                                {uploadedFile.name}
                                <IoClose
                                    className="text-red-500 cursor-pointer"
                                    onClick={() => {
                                        setUploadedFile(null);
                                        setValue("file", null);
                                    }}
                                />
                            </div>
                        )}

                        {/* Buttons */}
                        <div className="flex justify-end gap-4 mt-4">
                            {/* Cancel Button */}
                            <button
                                type="button"
                                onClick={() => {
                                    reset();
                                    setUploadedFile(null);
                                }}
                                className="w-[162px] h-[44px] rounded-[56px] border border-[#595F7A] px-8 py-2 text-[#595F7A] bg-white hover:bg-[#595F7A] hover:text-white transition-colors duration-300 cursor-pointer"
                                disabled={isSubmitting}
                            >
                                Cancel
                            </button>

                            {/* Save as Draft Button */}
                            <button
                                type="button"
                                onClick={handleSubmit((data) => onSubmit(data, "Draft"))}
                                disabled={isSubmitting}
                                className="w-[183px] h-[44px] rounded-[56px] border border-[#3B82F6] px-8 py-2 text-[#3B82F6] bg-white hover:bg-[#3B82F6] hover:text-white transition-colors duration-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting && submitStatus === "drafting" ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-[#3B82F6]" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Drafting...
                                    </span>
                                ) : "Save as Draft"}
                            </button>

                            {/* Publish Button */}
                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className="w-[204px] h-[44px] rounded-[56px] px-6 py-2 text-white bg-[#F95524] hover:bg-orange-600 transition-colors duration-300 cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {isSubmitting && submitStatus === "publishing" ? (
                                    <span className="flex items-center justify-center gap-2">
                                        <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Publishing...
                                    </span>
                                ) : "Publish Notice"}
                            </button>
                        </div>
                    </div>
                </div>
            </form>
        </div>
    );
};

export default CreateNotice;