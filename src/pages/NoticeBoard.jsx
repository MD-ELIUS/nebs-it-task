import React, { useState, useEffect } from 'react';
import { IoIosAdd, IoIosArrowDown, IoIosEye, IoIosArrowBack, IoIosArrowForward } from 'react-icons/io';
import { MdOutlineEditNote, MdEdit, MdCheck, MdClose, MdArrowBackIosNew } from 'react-icons/md';
import { Link } from 'react-router';
import { BsThreeDotsVertical } from 'react-icons/bs';
import { FiEdit2 } from 'react-icons/fi';
import { FaLongArrowAltLeft, FaLongArrowAltRight, FaToggleOff, FaToggleOn } from 'react-icons/fa';
import { useForm } from 'react-hook-form';

const NoticeBoard = () => {
    const [notices, setNotices] = useState([]);
    const [filteredNotices, setFilteredNotices] = useState([]);
    const [selectedAction, setSelectedAction] = useState(null);
    const [showEditModal, setShowEditModal] = useState(false);
    const [editingNotice, setEditingNotice] = useState(null);
    const [employees, setEmployees] = useState([]);
    const [loading, setLoading] = useState(false);
    const [totalCounts, setTotalCounts] = useState({
        published: 0,
        draft: 0
    });
    const [filters, setFilters] = useState({
        department: '',
        search: '',
        status: '',
        date: ''
    });
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalNotices: 0,
        hasNextPage: false,
        hasPrevPage: false,
        limit: 5
    });

    const { register, handleSubmit, reset, setValue, watch, formState: { errors } } = useForm();

    const selectedTarget = watch("targetDepartment") || "individual";
    const isIndividual = selectedTarget === "individual";

    // Fetch notices from backend with filters
    useEffect(() => {
        fetchNotices();
        fetchEmployees();
    }, []);

    // Fetch notices when filters change
    useEffect(() => {
        if (Object.keys(filters).some(key => filters[key] !== '')) {
            fetchNotices(1); // Reset to page 1 when filters change
        } else {
            fetchNotices();
        }
    }, [filters]);

    const buildQueryParams = (page = pagination.currentPage) => {
        const params = new URLSearchParams();

        if (filters.department) params.append('department', filters.department);
        if (filters.search) params.append('search', filters.search);
        if (filters.status && filters.status !== 'all') params.append('status', filters.status);
        if (filters.date) params.append('date', filters.date);

        params.append('page', page);
        params.append('limit', pagination.limit);

        return params.toString() ? `?${params.toString()}` : '';
    };

    const fetchNotices = async (page = pagination.currentPage) => {
        setLoading(true);
        try {
            const queryParams = buildQueryParams(page);
            const response = await fetch(`http://localhost:5203/notices${queryParams}`);
            const data = await response.json();
            setNotices(data.notices || []);
            setFilteredNotices(data.notices || []);
            setTotalCounts({
                published: data.counts?.published || 0,
                draft: data.counts?.draft || 0
            });
            setPagination(data.pagination || {
                currentPage: page,
                totalPages: 1,
                totalNotices: 0,
                hasNextPage: false,
                hasPrevPage: false,
                limit: 5
            });
        } catch (error) {
            console.error('Error fetching notices:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchEmployees = async () => {
        try {
            const response = await fetch('http://localhost:5203/employees');
            const data = await response.json();
            setEmployees(data);
        } catch (error) {
            console.error('Error fetching employees:', error);
        }
    };

    const handleFilterChange = (key, value) => {
        setFilters(prev => ({
            ...prev,
            [key]: value
        }));
    };

const resetFilters = async () => {
    // Reset filters state
    setFilters({
        department: '',
        search: '',
        status: '',
        date: ''
    });
    
    // Clear notices immediately
    setNotices([]);
    setFilteredNotices([]);
    
    // Force a fresh fetch without any filters
    try {
        setLoading(true);
        const response = await fetch(`http://localhost:5203/notices?page=1&limit=${pagination.limit}`);
        const data = await response.json();
        
        // Update state with all data
        setNotices(data.notices || []);
        setFilteredNotices(data.notices || []);
        setTotalCounts({
            published: data.counts?.published || 0,
            draft: data.counts?.draft || 0
        });
        setPagination(data.pagination || {
            currentPage: 1,
            totalPages: 1,
            totalNotices: 0,
            hasNextPage: false,
            hasPrevPage: false,
            limit: 5
        });
    } catch (error) {
        console.error('Error fetching notices:', error);
    } finally {
        setLoading(false);
    }
};

    const handleViewNotice = (fileId) => {
        if (fileId) {
            window.open(`http://localhost:5203/files/${fileId}`, '_blank');
        }
    };

    const handleEditNotice = (notice) => {
        setEditingNotice(notice);
        setShowEditModal(true);

        // Populate form with notice data
        setTimeout(() => {
            setValue("targetDepartment", notice.targetDepartment);
            setValue("noticeTitle", notice.noticeTitle);
            setValue("employeeName", notice.employeeName);
            setValue("publishDate", notice.publishDate ? new Date(notice.publishDate).toISOString().split('T')[0] : '');
            setValue("noticeType", notice.noticeType);
            setValue("employeeID", notice.employeeID);
            setValue("employeePosition", notice.employeePosition);
            setValue("status", notice.status);
        }, 100);
    };

    const handleToggleStatus = async (noticeId, currentStatus) => {
        const newStatus = currentStatus === 'Published' ? 'Unpublished' : 'Published';

        try {
            const response = await fetch(`http://localhost:5203/notices/${noticeId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: newStatus })
            });

            if (response.ok) {
                fetchNotices(pagination.currentPage); // Refresh the current page
                setSelectedAction(null); // Close the dropdown
            }
        } catch (error) {
            console.error('Error updating status:', error);
        }
    };

    const getDepartmentColor = (department) => {
        const colors = {
            'all': '#4F46E5',
            'Web Team': '#4F46E5',
            'Finance': '#059669',
            'Sales Team': '#D97706',
            'Database Team': '#334155',
            'Admin': '#7C3AED',
            'individual': '#0EA5E9',
            'HR': '#E11D48'
        };
        return colors[department] || '#595F7A';
    };

    const getStatusStyles = (status) => {
        const styles = {
            Published: {
                bg: '#DAFAEF',
                color: '#00A46E'
            },
            Unpublished: {
                bg: '#F0F0F0',
                color: '#334155'
            },
            Draft: {
                bg: '#F9EDE0',
                color: '#F59E0B'
            }
        };
        return styles[status] || { bg: '#F0F0F0', color: '#334155' };
    };

    const formatDate = (dateString) => {
        if (!dateString) return '';
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const monthNames = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
        const month = monthNames[date.getMonth()];
        const year = date.getFullYear();
        return `${day}-${month}-${year}`;
    };

    const handleActionClick = (noticeId, e) => {
        e.stopPropagation();
        setSelectedAction(selectedAction === noticeId ? null : noticeId);
    };

    const handleDelete = async (noticeId) => {
        if (window.confirm('Are you sure you want to delete this notice?')) {
            try {
                const response = await fetch(`http://localhost:5203/notices/${noticeId}`, {
                    method: 'DELETE'
                });

                if (response.ok) {
                    fetchNotices(pagination.currentPage); // Refresh the current page
                    setSelectedAction(null);
                }
            } catch (error) {
                console.error('Error deleting notice:', error);
            }
        }
    };

    const handlePublishNow = async (noticeId) => {
        try {
            const response = await fetch(`http://localhost:5203/notices/${noticeId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({ status: 'Published' })
            });

            if (response.ok) {
                fetchNotices(pagination.currentPage); // Refresh the current page
                setSelectedAction(null);
            }
        } catch (error) {
            console.error('Error publishing notice:', error);
        }
    };

    const handleDuplicate = async (noticeId) => {
        try {
            const response = await fetch(`http://localhost:5203/notices/${noticeId}/duplicate`, {
                method: 'POST'
            });

            if (response.ok) {
                fetchNotices(pagination.currentPage); // Refresh the current page
                setSelectedAction(null);
            }
        } catch (error) {
            console.error('Error duplicating notice:', error);
        }
    };

    const onSubmitEdit = async (data) => {
        if (!editingNotice) return;

        try {
            const response = await fetch(`http://localhost:5203/notices/${editingNotice._id}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    targetDepartment: data.targetDepartment,
                    noticeTitle: data.noticeTitle,
                    employeeName: data.employeeName,
                    publishDate: data.publishDate,
                    noticeType: data.noticeType,
                    employeeID: data.employeeID,
                    employeePosition: data.employeePosition,
                    status: data.status
                })
            });

            if (response.ok) {
                fetchNotices(pagination.currentPage); // Refresh the current page
                setShowEditModal(false);
                setEditingNotice(null);
                reset();
            }
        } catch (error) {
            console.error('Error updating notice:', error);
        }
    };

    const handlePageChange = (newPage) => {
        if (newPage >= 1 && newPage <= pagination.totalPages) {
            fetchNotices(newPage);
        }
    };

    const generatePageNumbers = () => {
        const { currentPage, totalPages } = pagination;
        const pages = [];
        const maxVisiblePages = 5;

        if (totalPages <= maxVisiblePages) {
            // Show all pages if total pages is less than or equal to maxVisiblePages
            for (let i = 1; i <= totalPages; i++) {
                pages.push(i);
            }
        } else {
            // Always show first page
            pages.push(1);

            // Calculate start and end of visible pages
            let startPage = Math.max(2, currentPage - 1);
            let endPage = Math.min(totalPages - 1, currentPage + 1);

            // Adjust if we're near the beginning
            if (currentPage <= 3) {
                endPage = Math.min(totalPages - 1, 4);
            }

            // Adjust if we're near the end
            if (currentPage >= totalPages - 2) {
                startPage = Math.max(2, totalPages - 3);
            }

            // Add ellipsis after first page if needed
            if (startPage > 2) {
                pages.push('...');
            }

            // Add middle pages
            for (let i = startPage; i <= endPage; i++) {
                pages.push(i);
            }

            // Add ellipsis before last page if needed
            if (endPage < totalPages - 1) {
                pages.push('...');
            }

            // Always show last page
            if (totalPages > 1) {
                pages.push(totalPages);
            }
        }

        return pages;
    };

    const noticeOptions = [
        "Warning / Disciplinary",
        "Performance Improvement",
        "Appreciation / Recognition",
        "Attendance / Leave Issue",
        "Payroll / Compensation",
        "Contract / Role Update",
        "Advisory / Personal Reminder",
    ];

    return (
        <div className='min-w-0'>
            {/* Edit Modal */}
            {showEditModal && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                    <div className="bg-white rounded-xl w-[800px] max-h-[90vh] overflow-y-auto">
                        <div className="p-6">
                            <div className="flex justify-between items-center mb-6">
                                <div className="flex items-center gap-4">
                                    <button
                                        onClick={() => {
                                            setShowEditModal(false);
                                            setEditingNotice(null);
                                            reset();
                                        }}
                                        className="p-2 rounded-lg border border-gray-300"
                                    >
                                        <MdArrowBackIosNew />
                                    </button>
                                    <h2 className="text-xl font-semibold text-gray-800">Edit Notice</h2>
                                </div>
                                <button
                                    onClick={() => {
                                        setShowEditModal(false);
                                        setEditingNotice(null);
                                        reset();
                                    }}
                                    className="p-2 text-gray-500 hover:text-gray-700"
                                >
                                    <MdClose size={24} />
                                </button>
                            </div>

                            <form onSubmit={handleSubmit(onSubmitEdit)}>
                                <div className="space-y-6">
                                    {/* Target Department */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">
                                            Target Department(s) or Individual
                                        </label>
                                        <select
                                            {...register("targetDepartment", { required: true })}
                                            className="w-full h-12 px-4 border border-gray-300 rounded-md"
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
                                    </div>

                                    {/* Notice Title */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">
                                            Notice Title
                                        </label>
                                        <input
                                            type="text"
                                            {...register("noticeTitle", { required: true })}
                                            className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                        />
                                    </div>

                                    {/* Employee Info for Individual */}
                                    {isIndividual && (
                                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-700">
                                                    Employee ID
                                                </label>
                                                <select
                                                    {...register("employeeID")}
                                                    className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                                >
                                                    <option value="">Select Employee</option>
                                                    {employees.map((emp) => (
                                                        <option key={emp._id} value={emp.employeeId}>
                                                            {emp.employeeId} - {emp.employeeName}
                                                        </option>
                                                    ))}
                                                </select>
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-700">
                                                    Employee Name
                                                </label>
                                                <input
                                                    type="text"
                                                    {...register("employeeName")}
                                                    className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                                    readOnly
                                                />
                                            </div>

                                            <div className="space-y-2">
                                                <label className="text-sm font-medium text-gray-700">
                                                    Position
                                                </label>
                                                <input
                                                    type="text"
                                                    {...register("employeePosition")}
                                                    className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                                    readOnly
                                                />
                                            </div>
                                        </div>
                                    )}

                                    {/* Notice Type & Publish Date */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Notice Type
                                            </label>
                                            <select
                                                {...register("noticeType", { required: true })}
                                                className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                            >
                                                <option value="">Select Notice Type</option>
                                                {noticeOptions.map((opt) => (
                                                    <option key={opt} value={opt}>
                                                        {opt}
                                                    </option>
                                                ))}
                                            </select>
                                        </div>

                                        <div className="space-y-2">
                                            <label className="text-sm font-medium text-gray-700">
                                                Publish Date
                                            </label>
                                            <input
                                                type="date"
                                                {...register("publishDate", { required: true })}
                                                className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                            />
                                        </div>
                                    </div>

                                    {/* Status */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-medium text-gray-700">
                                            Status
                                        </label>
                                        <select
                                            {...register("status", { required: true })}
                                            className="w-full h-12 px-4 border border-gray-300 rounded-md"
                                        >
                                            <option value="Published">Published</option>
                                            <option value="Draft">Draft</option>
                                            <option value="Unpublished">Unpublished</option>
                                        </select>
                                    </div>

                                    {/* Submit Buttons */}
                                    <div className="flex justify-end gap-4 pt-6">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShowEditModal(false);
                                                setEditingNotice(null);
                                                reset();
                                            }}
                                            className="px-6 py-2 border border-gray-400 rounded-lg text-gray-700"
                                        >
                                            Cancel
                                        </button>
                                        <button
                                            type="submit"
                                            className="px-6 py-2 bg-[#F95524] text-white rounded-lg"
                                        >
                                            Update Notice
                                        </button>
                                    </div>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            )}

            {/* Main Content */}
            <div className='flex flex-col lg:flex-row lg:justify-between lg:items-center mb-[40px] gap-4'>
                <div className='flex flex-col gap-2'>
                    <h4 className='text-[#232948] text-[20px] font-medium'>Notice Management</h4>
                    <div>
                        <p className='text-[14px] font-medium text-gray-600 flex gap-3'>
                            <span className='text-[#00A46E]'>Active Notices: {totalCounts.published}</span> |
                            <span className='text-[#FFA307]'>Draft Notice: {totalCounts.draft}</span>
                        </p>
                    </div>
                </div>

                <div className='flex gap-4 items-center flex-wrap'>
                    <Link to="/create-notice" className='bg-[#F95524] rounded-lg p-3 text-white font-medium text-[14px] flex items-center gap-2 whitespace-nowrap'>
                        <IoIosAdd size={20} /> Create Notice
                    </Link>
                    <Link to="/draft-notices" className='border border-[#F59E0B] rounded-lg p-3 text-[#F59E0B] font-medium text-[14px] flex items-center gap-2 whitespace-nowrap'>
                        <MdOutlineEditNote size={20} /> All Draft Notice
                    </Link>
                </div>
            </div>

            <div className='flex flex-col lg:flex-row lg:justify-between lg:items-center mb-6 gap-4'>
                <div>
                    {/* Optional: Add any left side content */}
                </div>

                <div className='flex flex-wrap items-center gap-3 text-[14px]'>
                    <p className='text-[#232948] font-medium whitespace-nowrap'>Filter By:</p>

                    {/* Department Filter */}
                    <div className="relative inline-block">
                        <select
                            value={filters.department}
                            onChange={(e) => handleFilterChange('department', e.target.value)}
                            className="h-[40px] px-4 py-[9px] pr-10 border border-[0.5px] border-[#9096B1] rounded-[4px] appearance-none text-[14px] leading-[22px] font-normal font-['Inter'] text-[#595F7A] bg-white focus:outline-none whitespace-nowrap"
                        >
                            <option value="" disabled className="text-gray-400">
                                Departments or individuals
                            </option>
                            <option value="all">All Departments</option>
                            <option value="individual">Individual</option>
                            <option value="Finance">Finance</option>
                            <option value="Sales Team">Sales Team</option>
                            <option value="Web Team">Web Team</option>
                            <option value="Database Team">Database Team</option>
                            <option value="Admin">Admin</option>
                            <option value="HR">HR</option>
                        </select>
                        <IoIosArrowDown className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-[#595F7A] text-lg" />
                    </div>

                    {/* Search Filter */}
                    <div className="relative inline-block">
                        <input
                            type="text"
                            placeholder="Employee Id or Name"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            className="h-[40px] px-4 py-[9px] border border-[0.5px] border-[#9096B1] rounded-[4px] text-[14px] leading-[22px] font-normal font-['Inter'] text-[#595F7A] bg-white focus:outline-none min-w-[180px]"
                        />
                    </div>

                    {/* Status Filter */}
                    <div className="relative">
                        <select
                            value={filters.status}
                            onChange={(e) => handleFilterChange('status', e.target.value)}
                            className="h-[40px] px-4 py-[9px] pr-10 border border-[0.5px] border-[#9096B1] rounded-[4px] appearance-none text-[14px] leading-[22px] font-normal font-['Inter'] text-[#595F7A] bg-white focus:outline-none"
                        >
                            <option value="" disabled className="text-gray-400">
                                Status
                            </option>
                            <option value="all">All</option>
                            <option value="published">Published</option>
                            <option value="unpublished">Unpublished</option>
                            <option value="draft">Draft</option>
                        </select>
                        <IoIosArrowDown className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-[#595F7A] text-lg" />
                    </div>

                    {/* Date Filter */}
                    <div className="relative inline-block">
                        <input
                            type="date"
                            value={filters.date}
                            onChange={(e) => handleFilterChange('date', e.target.value)}
                            className="h-[40px] px-4 py-[9px] border border-[0.5px] border-[#9096B1] rounded-[4px] text-[14px] leading-[22px] font-normal font-['Inter'] text-[#595F7A] bg-white focus:outline-none"
                            placeholder="Published on"
                        />
                    </div>

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="h-[40px] px-4 py-[9px] border border-[0.5px] border-[#9096B1] rounded-[4px] text-[14px] leading-[22px] font-normal font-['Inter'] text-[#3B82F6] bg-transparent whitespace-nowrap transition hover:bg-[#3B82F6]/10"
                    >
                        Reset Filters
                    </button>
                </div>
            </div>

            {/* Notice Table */}
            <div className="overflow-x-auto">
                <div className="min-w-[1024px] rounded-xl shadow-lg bg-white border-2 border-gray-300">
                    {/* Table Header */}
                    <div className="w-full h-[56px] bg-[#FAFAFD] border-b border-[#9096B1] flex items-center">
                        <div className="w-[280px] px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Title</span>
                        </div>
                        <div className="w-[200px] px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Notice Type</span>
                        </div>
                        <div className="w-[200px] px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Departments/Individual</span>
                        </div>
                        <div className="w-[180px] px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Published On</span>
                        </div>
                        <div className="w-[140px] px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Status</span>
                        </div>
                        <div className="flex-1 px-6 py-4">
                            <span className="font-['Inter'] font-medium text-[16px] leading-[24px] text-[#232948]">Actions</span>
                        </div>
                    </div>

                    {/* Table Body */}
                    <div>
                        {loading ? (
                            <div className="h-[576px] flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-gray-400 mb-2">Loading...</div>
                                </div>
                            </div>
                        ) : notices.length > 0 ? (
                            notices.map((notice) => (
                                <div key={notice._id} className="h-[72px] border-b border-[#E6E8F0] hover:bg-[#FAFAFD] flex items-center">
                                    {/* Title Column */}
                                    <div className="w-[280px] px-6">
                                        <span className="font-['Inter'] font-normal text-[14px] leading-[22px] text-[#1A1F3C] truncate block">
                                            {notice.noticeTitle}
                                        </span>
                                    </div>

                                    {/* Notice Type Column */}
                                    <div className="w-[200px] px-6">
                                        <span className="font-['Inter'] font-normal text-[14px] leading-[22px] text-[#595F7A]">
                                            {notice.noticeType}
                                        </span>
                                    </div>

                                    {/* Department/Individual Column */}
                                    <div className="w-[200px] px-6">
                                        <span
                                            className="font-['Inter'] font-normal text-[14px] leading-[22px]"
                                            style={{ color: getDepartmentColor(notice.targetDepartment) }}
                                        >
                                            {notice.targetDepartment === 'individual'
                                                ? `${notice.employeeName} (${notice.employeeID})`
                                                : notice.targetDepartment}
                                        </span>
                                    </div>

                                    {/* Published On Column */}
                                    <div className="w-[180px] px-6">
                                        <span className="font-['Inter'] font-normal text-[14px] leading-[22px] text-[#595F7A]">
                                            {formatDate(notice.publishDate)}
                                        </span>
                                    </div>

                                    {/* Status Column */}
                                    <div className="w-[140px] px-6">
                                        <span
                                            className={`inline-flex items-center justify-center font-['Inter'] font-medium text-[14px] leading-[22px] rounded-[4px]
                                                ${notice.status === 'Published' ? 'bg-[#DAFAEF] text-[#00A46E]' : ''}
                                                ${notice.status === 'Draft' ? 'bg-[#F9EDE0] text-[#F59E0B]' : ''}
                                                ${notice.status === 'Unpublished' ? 'bg-[#F0F0F0] text-[#334155]' : ''}`}
                                            style={{
                                                width: '90px',
                                                height: '26px',
                                                borderRadius: '4px',
                                                paddingTop: '2px',
                                                paddingRight: '12px',
                                                paddingBottom: '2px',
                                                paddingLeft: '12px',
                                            }}
                                        >
                                            {notice.status}
                                        </span>
                                    </div>

                                    {/* Actions Column */}
                                    <div className="flex-1 px-6">
                                        <div className="flex items-center gap-4 relative">
                                            {/* View Icon */}
                                            <button
                                                onClick={() => handleViewNotice(notice.fileUrl)}
                                                className="p-2 text-[#3B82F6] hover:bg-[#3B82F6]/10 rounded-lg transition-colors"
                                                title="View Notice"
                                                disabled={!notice.fileUrl}
                                            >
                                                <IoIosEye size={20} />
                                            </button>

                                            {/* Edit Icon */}
                                            <button
                                                onClick={() => handleEditNotice(notice)}
                                                className="p-2 text-[#059669] hover:bg-[#059669]/10 rounded-lg transition-colors"
                                                title="Edit Notice"
                                            >
                                                <MdEdit size={20} />
                                            </button>

                                            {/* Three Dots Menu */}
                                            <div className="relative">
                                                <button
                                                    onClick={(e) => handleActionClick(notice._id, e)}
                                                    className="p-2 text-[#595F7A] hover:bg-gray-100 rounded-lg transition-colors"
                                                    title="More Options"
                                                >
                                                    <BsThreeDotsVertical size={20} />
                                                </button>

                                                {/* Dropdown Menu */}
                                                {selectedAction === notice._id && (
                                                    <div
                                                        className="absolute right-0 top-10 z-10 w-[198px] bg-white rounded-lg shadow-lg border border-gray-200"
                                                        style={{ boxShadow: '0px 4px 20px rgba(0, 0, 0, 0.1)' }}
                                                    >
                                                        <div className="py-2">
                                                            {/* Toggle Button Row - with larger size */}
                                                            <div className="w-full px-4 py-4 flex items-center justify-between text-[#232948] hover:bg-gray-50 font-['Inter'] font-normal text-[16px]">
                                                                <span className="text-[16px] font-medium">{notice.status === 'Published' ? 'Published' : 'Unpublished'}</span>
                                                                <button
                                                                    onClick={() => handleToggleStatus(notice._id, notice.status)}
                                                                    className="focus:outline-none"
                                                                    title={notice.status === 'Published' ? 'Unpublish' : 'Publish'}
                                                                >
                                                                    {notice.status === 'Published' ? (
                                                                        <FaToggleOn className="text-[#10B93D] text-2xl" />
                                                                    ) : (
                                                                        <FaToggleOff className="text-gray-400 text-2xl" />
                                                                    )}
                                                                </button>
                                                            </div>
                                                        </div>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            ))
                        ) : (
                            <div className="h-[576px] flex items-center justify-center">
                                <div className="text-center">
                                    <div className="text-gray-400 mb-2">No notices found</div>
                                    <div className="text-gray-500 text-sm">Try adjusting your filters or create a new notice</div>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Pagination - Center aligned with arrows on sides */}
            {pagination.totalNotices > 0 && (
                <div className="flex flex-wrap justify-center items-center gap-3 md:gap-6 mt-8 px-4">

                    {/* Previous arrow */}
                    <button
                        onClick={() => handlePageChange(pagination.currentPage - 1)}
                        disabled={!pagination.hasPrevPage}
                        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${pagination.hasPrevPage
                                ? 'text-[#595F7A] hover:text-[#3B82F6] hover:bg-blue-50'
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                        title="Previous Page"
                    >
                        <FaLongArrowAltLeft size={20} />
                    </button>

                    {/* Page numbers in center - Responsive Gap use kora hoyeche */}
                    <div className="flex items-center gap-2 sm:gap-4 md:gap-6">
                        {generatePageNumbers().map((pageNum, index) => (
                            <React.Fragment key={index}>
                                {pageNum === '...' ? (
                                    <span className="px-1 md:px-2 text-[#595F7A] font-bold">...</span>
                                ) : (
                                    <button
                                        onClick={() => handlePageChange(pageNum)}
                                        className={`flex items-center justify-center min-w-[32px] h-8 md:w-10 md:h-10 rounded-lg text-[14px] md:text-[16px] font-medium transition-all ${pagination.currentPage === pageNum
                                                ? 'text-[#3B82F6] border-2 border-[#3B82F6] bg-blue-50'
                                                : 'text-[#595F7A] hover:text-[#3B82F6] hover:bg-gray-100'
                                            }`}
                                    >
                                        {pageNum}
                                    </button>
                                )}
                            </React.Fragment>
                        ))}
                    </div>

                    {/* Next arrow */}
                    <button
                        onClick={() => handlePageChange(pagination.currentPage + 1)}
                        disabled={!pagination.hasNextPage}
                        className={`flex items-center justify-center w-10 h-10 rounded-lg transition-all ${pagination.hasNextPage
                                ? 'text-[#595F7A] hover:text-[#3B82F6] hover:bg-blue-50'
                                : 'text-gray-300 cursor-not-allowed'
                            }`}
                        title="Next Page"
                    >
                        <FaLongArrowAltRight size={20} />
                    </button>
                </div>
            )}
        </div>
    );
};

export default NoticeBoard;