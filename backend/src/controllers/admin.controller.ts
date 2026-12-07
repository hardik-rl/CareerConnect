
// import type { Request, Response } from "express";
// import prisma from "../lib/prisma.js";

// // Admin Dashboard
// export const getAdminDashboard = async (
//   _req: Request,
//   res: Response,
// ) => {
//   try {
//     const startDate = new Date();
// startDate.setUTCHours(0, 0, 0, 0);
// startDate.setUTCDate(startDate.getUTCDate() - 6);

// const applicationDates = await prisma.application.findMany({
//   where: {
//     createdAt: {
//       gte: startDate,
//     },
//   },
//   select: {
//     createdAt: true,
//   },
// });

// const dailyCounts = new Map<string, number>();

// for (let i = 0; i < 7; i++) {
//   const date = new Date(startDate);
//   date.setUTCDate(startDate.getUTCDate() + i);

//   const key = date.toISOString().slice(0, 10);
//   dailyCounts.set(key, 0);
// }

// for (const application of applicationDates) {
//   const key = new Date(application.createdAt).toISOString().slice(0, 10);

//   dailyCounts.set(key, (dailyCounts.get(key) ?? 0) + 1);
// }

// const applicationActivity = Array.from(dailyCounts.entries()).map(
//   ([date, count]) => ({
//     date,
//     count,
//   })
// );
//     const [
//       totalUsers,
//       totalJobSeekers,
//       totalEmployers,
//       totalCompanies,
//       totalJobs,
//       activeJobs,
//       totalApplications,
//       recentJobs,
//       recentApplications,
//     ] = await Promise.all([
//       prisma.user.count(),

//       prisma.user.count({
//         where: { role: "JOB_SEEKER" },
//       }),

//       prisma.user.count({
//         where: { role: "EMPLOYER" },
//       }),

//       prisma.company.count(),

//       prisma.job.count(),

//       prisma.job.count({
//         where: { isActive: true },
//       }),

//       prisma.application.count(),

//       prisma.job.findMany({
//         take: 5,
//         orderBy: { createdAt: "desc" },
//         select: {
//           id: true,
//           title: true,
//           location: true,
//           isActive: true,
//           createdAt: true,
//           company: {
//             select: {
//               id: true,
//               name: true,
//             },
//           },
//         },
//       }),

//       prisma.application.findMany({
//         take: 5,
//         orderBy: { createdAt: "desc" },
//         select: {
//           id: true,
//           status: true,
//           createdAt: true,
//           user: {
//             select: {
//               id: true,
//               name: true,
//               email: true,
//             },
//           },
//           job: {
//             select: {
//               id: true,
//               title: true,
//               company: {
//                 select: {
//                   name: true,
//                 },
//               },
//             },
//           },
//         },
//       }),
//     ]);

//     return res.status(200).json({
//       success: true,
//       data: {
//         stats: {
//           totalUsers,
//           totalJobSeekers,
//           totalEmployers,
//           totalCompanies,
//           totalJobs,
//           activeJobs,
//           inactiveJobs: totalJobs - activeJobs,
//           totalApplications,
          
//         },
//         recentJobs,
//         recentApplications,
//         applicationActivity
//       },
//     });
//   } catch (error) {
//     console.error("Admin dashboard error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to load admin dashboard",
//     });
//   }
// };

// // Admin: Get all users
// export const getAdminUsers = async (
//   _req: Request,
//   res: Response,
// ) => {
//   try {
//     const users = await prisma.user.findMany({
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         name: true,
//         email: true,
//         role: true,
//         createdAt: true,
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       count: users.length,
//       data: users,
//     });
//   } catch (error) {
//     console.error("Admin users error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch users",
//     });
//   }
// };

// // Admin: Get all companies
// export const getAdminCompanies = async (
//   _req: Request,
//   res: Response,
// ) => {
//   try {
//     const companies = await prisma.company.findMany({
//       orderBy: { createdAt: "desc" },
//       select: {
//         id: true,
//         name: true,
//         description: true,
//         website: true,
//         location: true,
//         createdAt: true,
//         userId: true,
//         jobs: true,
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       count: companies.length,
//       data: companies,
//     });
//   } catch (error) {
//     console.error("Admin companies error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch companies",
//     });
//   }
// };

// // Admin: Get all jobs
// export const getAdminJobs = async (
//   _req: Request,
//   res: Response,
// ) => {
//   try {
//     const jobs = await prisma.job.findMany({
//       orderBy: { createdAt: "desc" },
//       include: {
//         company: {
//           select: {
//             id: true,
//             name: true,
//           },
//         },
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       count: jobs.length,
//       data: jobs,
//     });
//   } catch (error) {
//     console.error("Admin jobs error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch jobs",
//     });
//   }
// };

// // Admin: Get all applications
// export const getAdminApplications = async (
//   _req: Request,
//   res: Response,
// ) => {
//   try {
//     const applications = await prisma.application.findMany({
//       orderBy: { createdAt: "desc" },
//       include: {
//         user: {
//           select: {
//             id: true,
//             name: true,
//             email: true,
//           },
//         },
//         job: {
//           select: {
//             id: true,
//             title: true,
//             company: {
//               select: {
//                 id: true,
//                 name: true,
//               },
//             },
//           },
//         },
//       },
//     });

//     return res.status(200).json({
//       success: true,
//       count: applications.length,
//       data: applications,
//     });
//   } catch (error) {
//     console.error("Admin applications error:", error);

//     return res.status(500).json({
//       success: false,
//       message: "Unable to fetch applications",
//     });
//   }
// };



// export const createAdminCompany = async (
//   req: Request,
//   res: Response
// ) => {
//   try {
//     const {
//       name,
//       description,
//       website,
//       location,
//       userId,
//     } = req.body;

//     // Required validation
//     if (
//       !name ||
//       typeof name !== "string" ||
//       !name.trim()
//     ) {
//       return res.status(400).json({
//         success: false,
//         message: "Company name is required.",
//       });
//     }

//     if (!userId || typeof userId !== "string") {
//       return res.status(400).json({
//         success: false,
//         message: "Please select an employer.",
//       });
//     }
    

//     // Check employer exists
//     const employer = await prisma.user.findUnique({
//       where: {
//         id: userId,
//       },
//       select: {
//         id: true,
//         role: true,
//       },
//     });

//     if (!employer) {
//       return res.status(404).json({
//         success: false,
//         message: "Employer not found.",
//       });
//     }

//     if (employer.role !== "EMPLOYER") {
//       return res.status(400).json({
//         success: false,
//         message: "Selected user is not an employer.",
//       });
//     }

//     // Check if employer already has a company
// const existingCompany = await prisma.company.findUnique({
//   where: {
//     userId,
//   },
// });

// if (existingCompany) {
//   return res.status(409).json({
//     success: false,
//     message: `${employer.id} already has a company registered.`,
//   });
// }

//     // Create company
//     const company = await prisma.company.create({
//       data: {
//         name: name.trim(),
//         description: description?.trim() || null,
//         website: website?.trim() || null,
//         location: location?.trim() || null,
//         userId,
//       },
//       include: {
//         _count: {
//           select: {
//             jobs: true,
//           },
//         },
//       },
//     });

//     return res.status(201).json({
//       success: true,
//       message: "Company created successfully.",
//       data: company,
//     });

//   } catch (error: any) {
//   console.error("Create admin company error:", error);

//   if (error.code === "P2002") {
//     return res.status(409).json({
//       success: false,
//       message: "This employer already has a company registered.",
//     });
//   }

//   return res.status(500).json({
//     success: false,
//     message: "Unable to create company.",
//   });
// }
// };



import type { Request, Response } from "express";
import type { AuthRequest } from "../middleware/auth.middleware.js";
import prisma from "../lib/prisma.js";

// ========================================
// ADMIN DASHBOARD
// ========================================

export const getAdminDashboard = async (
  _req: Request,
  res: Response
) => {
  try {
    const startDate = new Date();
    startDate.setUTCHours(0, 0, 0, 0);
    startDate.setUTCDate(startDate.getUTCDate() - 6);

    const applicationDates = await prisma.application.findMany({
      where: {
        createdAt: {
          gte: startDate,
        },
      },
      select: {
        createdAt: true,
      },
    });

    const dailyCounts = new Map<string, number>();

    for (let i = 0; i < 7; i++) {
      const date = new Date(startDate);
      date.setUTCDate(startDate.getUTCDate() + i);

      const key = date.toISOString().slice(0, 10);
      dailyCounts.set(key, 0);
    }

    for (const application of applicationDates) {
      const key = new Date(application.createdAt)
        .toISOString()
        .slice(0, 10);

      dailyCounts.set(
        key,
        (dailyCounts.get(key) ?? 0) + 1
      );
    }

    const applicationActivity = Array.from(
      dailyCounts.entries()
    ).map(([date, count]) => ({
      date,
      count,
    }));

    const [
      totalUsers,
      totalJobSeekers,
      totalEmployers,
      totalCompanies,
      totalJobs,
      activeJobs,
      totalApplications,
      recentJobs,
      recentApplications,
    ] = await Promise.all([
      prisma.user.count(),

      prisma.user.count({
        where: { role: "JOB_SEEKER" },
      }),

      prisma.user.count({
        where: { role: "EMPLOYER" },
      }),

      prisma.company.count(),

      prisma.job.count(),

      prisma.job.count({
        where: { isActive: true },
      }),

      prisma.application.count(),

      prisma.job.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          title: true,
          location: true,
          isActive: true,
          createdAt: true,
          company: {
            select: {
              id: true,
              name: true,
            },
          },
        },
      }),

      prisma.application.findMany({
        take: 5,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          status: true,
          createdAt: true,
          user: {
            select: {
              id: true,
              name: true,
              email: true,
            },
          },
          job: {
            select: {
              id: true,
              title: true,
              company: {
                select: {
                  name: true,
                },
              },
            },
          },
        },
      }),
    ]);

    return res.status(200).json({
      success: true,
      data: {
        stats: {
          totalUsers,
          totalJobSeekers,
          totalEmployers,
          totalCompanies,
          totalJobs,
          activeJobs,
          inactiveJobs: totalJobs - activeJobs,
          totalApplications,
        },
        recentJobs,
        recentApplications,
        applicationActivity,
      },
    });
  } catch (error) {
    console.error("Admin dashboard error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to load admin dashboard",
    });
  }
};

// ========================================
// ADMIN: GET ALL USERS
// ========================================

export const getAdminUsers = async (
  _req: Request,
  res: Response
) => {
  try {
    const users = await prisma.user.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        isActive: true,
        createdAt: true,
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      count: users.length,
      data: users,
    });
  } catch (error) {
    console.error("Admin users error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch users",
    });
  }
};

// ========================================
// ADMIN: GET ALL COMPANIES
// ========================================

export const getAdminCompanies = async (
  _req: Request,
  res: Response
) => {
  try {
    const companies = await prisma.company.findMany({
      orderBy: { createdAt: "desc" },
      select: {
        id: true,
        name: true,
        description: true,
        website: true,
        location: true,
        logo: true,
        createdAt: true,
        userId: true,
        isActive: true,
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        _count: {
          select: {
            jobs: true,
          },
        },
        jobs: {
          select: {
            id: true,
            title: true,
            location: true,
            isActive: true,
            createdAt: true,
          },
          orderBy: { createdAt: "desc" },
        },
      },
    });

    return res.status(200).json({
      success: true,
      count: companies.length,
      data: companies,
    });
  } catch (error) {
    console.error("Admin companies error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch companies",
    });
  }
};

// ========================================
// ADMIN: GET ALL JOBS
// ========================================

export const getAdminJobs = async (
  _req: Request,
  res: Response
) => {
  try {
    const jobs = await prisma.job.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      count: jobs.length,
      data: jobs,
    });
  } catch (error) {
    console.error("Admin jobs error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch jobs",
    });
  }
};

export const approveAdminJob = async (
  req: Request,
  res: Response
) => {
  try {
    const job = await prisma.job.findUnique({
      where: { id: req.params.id },
    });

    if (!job) {
      return res.status(404).json({
        success: false,
        message: "Job not found",
      });
    }

    const approvedJob = await prisma.job.update({
      where: { id: job.id },
      data: { isActive: true },
      include: {
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Job approved successfully",
      data: approvedJob,
    });
  } catch (error) {
    console.error("Admin job approval error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to approve job",
    });
  }
};

// ========================================
// ADMIN: GET ALL APPLICATIONS
// ========================================

export const getAdminApplications = async (
  _req: Request,
  res: Response
) => {
  try {
    const applications = await prisma.application.findMany({
      orderBy: { createdAt: "desc" },
      include: {
        user: {
          select: {
            id: true,
            name: true,
            email: true,
          },
        },
        job: {
          select: {
            id: true,
            title: true,
            company: {
              select: {
                id: true,
                name: true,
              },
            },
          },
        },
      },
    });

    return res.status(200).json({
      success: true,
      count: applications.length,
      data: applications,
    });
  } catch (error) {
    console.error("Admin applications error:", error);

    return res.status(500).json({
      success: false,
      message: "Unable to fetch applications",
    });
  }
};

// ========================================
// ADMIN: CREATE COMPANY
// ========================================

export const createAdminCompany = async (
  req: Request,
  res: Response
) => {
  try {
    const {
      name,
      description,
      website,
      location,
      userId,
    } = req.body;

    // Validate company name
    if (
      !name ||
      typeof name !== "string" ||
      !name.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Company name is required.",
      });
    }

    if (userId !== undefined && userId !== null && typeof userId !== "string") {
      return res.status(400).json({
        success: false,
        message: "Please select a valid employer.",
      });
    }

    const normalizedName = name.trim();

    if (typeof userId === "string" && userId.trim()) {
      const employer = await prisma.user.findUnique({
        where: { id: userId },
        select: { id: true, role: true, isActive: true },
      });

      if (!employer) {
        return res.status(404).json({
          success: false,
          message: "Employer not found.",
        });
      }

      if (employer.role !== "EMPLOYER") {
        return res.status(400).json({
          success: false,
          message: "Selected user is not an employer.",
        });
      }

      if (!employer.isActive) {
        return res.status(400).json({
          success: false,
          message: "A company cannot be created for a deactivated employer.",
        });
      }

      const existingEmployerCompany = await prisma.company.findUnique({
        where: { userId },
        select: { id: true, name: true },
      });

      if (existingEmployerCompany) {
        return res.status(409).json({
          success: false,
          message: "This employer already has a company registered.",
        });
      }
    }

    // Check duplicate company name (case-insensitive)
    const existingCompanyName =
      await prisma.company.findFirst({
        where: {
          name: {
            equals: normalizedName,
            mode: "insensitive",
          },
        },
        select: {
          id: true,
          name: true,
        },
      });

    if (existingCompanyName) {
      return res.status(409).json({
        success: false,
        message:
          "A company with this name already exists.",
      });
    }

    // Create company
    const company = await prisma.company.create({
      data: {
        name: normalizedName,
        description:
          typeof description === "string"
            ? description.trim() || null
            : null,
        website:
          typeof website === "string"
            ? website.trim() || null
            : null,
        location:
          typeof location === "string"
            ? location.trim() || null
            : null,
        userId: typeof userId === "string" && userId.trim() ? userId : null,
      },
      include: {
        _count: {
          select: {
            jobs: true,
          },
        },
      },
    });

    return res.status(201).json({
      success: true,
      message: "Company created successfully.",
      data: company,
    });
  } catch (error: any) {
    console.error("Create admin company error:", error);

    // Handle duplicate unique userId constraint
    if (error?.code === "P2002") {
      return res.status(409).json({
        success: false,
        message:
          "This employer already has a company registered.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to create company.",
    });
  }
};

// ========================================
// ADMIN: ASSIGN COMPANY TO EMPLOYER
// ========================================

export const assignAdminCompanyToUser = async (
  req: Request,
  res: Response
) => {
  try {
    const userId = req.params.id;
    const { companyId } = req.body;

    if (typeof userId !== "string" || typeof companyId !== "string" || !companyId.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid employer and company.",
      });
    }

    const employer = await prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        role: true,
        isActive: true,
        company: {
          select: {
            id: true,
            name: true,
          },
        },
      },
    });

    if (!employer) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (employer.role !== "EMPLOYER") {
      return res.status(400).json({
        success: false,
        message: "Companies can only be assigned to employer accounts.",
      });
    }

    if (!employer.isActive) {
      return res.status(400).json({
        success: false,
        message: "Companies can only be assigned to active employer accounts.",
      });
    }

    if (employer.company && employer.company.id !== companyId) {
      return res.status(409).json({
        success: false,
        message: `This employer already has ${employer.company.name} assigned.`,
      });
    }

    const company = await prisma.company.findUnique({
      where: { id: companyId },
      select: {
        id: true,
        name: true,
      },
    });

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found.",
      });
    }

    const assignedCompany = await prisma.company.update({
      where: { id: company.id },
      data: { userId: employer.id },
      select: {
        id: true,
        name: true,
        userId: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Company assigned successfully.",
      data: assignedCompany,
    });
  } catch (error: any) {
    console.error("Assign admin company error:", error);

    if (error?.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "This employer already has a company assigned.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to assign company.",
    });
  }
};

export const assignAdminCompanyEmployer = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;
    const { employerId } = req.body;

    if (
      typeof id !== "string" ||
      typeof employerId !== "string" ||
      !employerId.trim()
    ) {
      return res.status(400).json({
        success: false,
        message: "Please select a valid company and employer.",
      });
    }

    const [company, employer] = await Promise.all([
      prisma.company.findUnique({
        where: { id },
        select: { id: true, userId: true },
      }),
      prisma.user.findUnique({
        where: { id: employerId },
        select: {
          id: true,
          role: true,
          isActive: true,
          company: { select: { id: true } },
        },
      }),
    ]);

    if (!company) {
      return res.status(404).json({
        success: false,
        message: "Company not found.",
      });
    }

    if (company.userId) {
      return res.status(409).json({
        success: false,
        message: "This company is already assigned to an employer.",
      });
    }

    if (!employer) {
      return res.status(404).json({
        success: false,
        message: "Employer not found.",
      });
    }

    if (employer.role !== "EMPLOYER" || !employer.isActive) {
      return res.status(400).json({
        success: false,
        message: "Select an active employer account.",
      });
    }

    if (employer.company) {
      return res.status(409).json({
        success: false,
        message: "This employer already has a company assigned.",
      });
    }

    const assignment = await prisma.company.updateMany({
      where: { id, userId: null },
      data: { userId: employer.id },
    });

    if (assignment.count === 0) {
      return res.status(409).json({
        success: false,
        message: "This company has already been assigned to an employer.",
      });
    }

    const assignedCompany = await prisma.company.findUniqueOrThrow({
      where: { id },
      select: {
        id: true,
        userId: true,
        user: { select: { id: true, name: true, email: true } },
      },
    });

    return res.status(200).json({
      success: true,
      message: "Employer assigned successfully.",
      data: assignedCompany,
    });
  } catch (error: any) {
    console.error("Assign company employer error:", error);

    if (error?.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "This employer already has a company assigned.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to assign employer.",
    });
  }
};

export const setAdminCompanyActiveStatus = async (
  req: Request,
  res: Response
) => {
  try {
    const id = req.params.id;
    const { isActive } = req.body;

    if (typeof id !== "string" || typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "A valid company and status are required.",
      });
    }

    const company = await prisma.company.update({
      where: { id },
      data: { isActive },
      select: { id: true, isActive: true },
    });

    return res.status(200).json({
      success: true,
      message: isActive
        ? "Company activated successfully."
        : "Company deactivated successfully.",
      data: company,
    });
  } catch (error: any) {
    if (error?.code === "P2025") {
      return res.status(404).json({
        success: false,
        message: "Company not found.",
      });
    }

    console.error("Update admin company status error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update company status.",
    });
  }
};

export const setAdminUserActiveStatus = async (
  req: AuthRequest,
  res: Response
) => {
  try {
    const { id } = req.params;
    const { isActive } = req.body;

    if (typeof isActive !== "boolean") {
      return res.status(400).json({
        success: false,
        message: "A valid account status is required.",
      });
    }

    const user = await prisma.user.findUnique({
      where: { id },
      select: { id: true, role: true, isActive: true },
    });

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found.",
      });
    }

    if (!isActive && req.user?.userId === user.id) {
      return res.status(400).json({
        success: false,
        message: "You cannot deactivate your own admin account.",
      });
    }

    if (!isActive && user.role === "ADMIN" && user.isActive) {
      const activeAdmins = await prisma.user.count({
        where: { role: "ADMIN", isActive: true },
      });

      if (activeAdmins <= 1) {
        return res.status(409).json({
          success: false,
          message: "The last active admin account cannot be deactivated.",
        });
      }
    }

    const updatedUser = await prisma.user.update({
      where: { id },
      data: { isActive },
      select: {
        id: true,
        isActive: true,
      },
    });

    return res.status(200).json({
      success: true,
      message: isActive
        ? "User account reactivated successfully."
        : "User account deactivated successfully.",
      data: updatedUser,
    });
  } catch (error) {
    console.error("Update admin user status error:", error);
    return res.status(500).json({
      success: false,
      message: "Unable to update user account status.",
    });
  }
};


export const updateAdminCompany = async (
  req: Request,
  res: Response,
) => {
  try {
    const { id } = req.params;

    const { name, description, website, location } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({
        success: false,
        message: "Company name is required.",
      });
    }

    const existingCompany = await prisma.company.findUnique({
      where: { id },
    });

    if (!existingCompany) {
      return res.status(404).json({
        success: false,
        message: "Company not found.",
      });
    }

    const normalizedName = name.trim();

    const duplicateCompany = await prisma.company.findFirst({
      where: {
        id: { not: id },
        name: {
          equals: normalizedName,
          mode: "insensitive",
        },
      },
    });

    if (duplicateCompany) {
      return res.status(409).json({
        success: false,
        message: "A company with this name already exists.",
      });
    }

    const updatedCompany = await prisma.company.update({
      where: { id },
      data: {
        name: normalizedName,
        description: description?.trim() || null,
        website: website?.trim() || null,
        location: location?.trim() || null,
      },
    });

    return res.status(200).json({
      success: true,
      message: "Company updated successfully.",
      data: updatedCompany,
    });
  } catch (error: any) {
    console.error("Update company error:", error);

    if (error.code === "P2002") {
      return res.status(409).json({
        success: false,
        message: "Company name already exists.",
      });
    }

    return res.status(500).json({
      success: false,
      message: "Unable to update company.",
    });
  }
};