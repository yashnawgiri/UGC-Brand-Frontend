/**
 * Central API Module
 *
 * This file provides a unified interface for all API services. Clients should import
 * from this module rather than importing service classes directly.
 *
 * Two options are available:
 * 1. Service classes (BrandService, etc.) - For more advanced usage
 * 2. Convenience API objects (brandApi, etc.) - For simpler imports
 */

// Import service classes
import { BrandService } from "./brand.service";
import { CampaignService } from "./campaign.service";
import { SubmissionService } from "./submission.service";

// Export service classes for direct usage
export { BrandService } from "./brand.service";
export { CampaignService } from "./campaign.service";
export { SubmissionService } from "./submission.service";

/**
 * Brand API functions
 */
export const brandApi = {
    /** Get the current brand profile */
    getProfile: BrandService.getProfile,
    /** Get the current brand profile with token */
    getProfileWithToken: BrandService.getProfileWithToken,
    /** Update the brand profile */
    updateProfile: BrandService.updateProfile,
    /** Login with email and password */
    login: BrandService.login,
    /** Create a new brand account */
    signup: BrandService.signup,
    /** Update the brand's password */
    updatePassword: BrandService.updatePassword,
    /** Save a Facebook authentication token */
    saveFbAuthToken: BrandService.saveFbAuthToken,
    /** Get all categories */
    getCategories: BrandService.getCategories,
};

/**
 * Campaign API functions
 */
export const campaignApi = {
    /** Get all campaigns for the current brand */
    getBrandCampaigns: CampaignService.getCampaigns,
    /** Get a single campaign by ID */
    getCampaign: CampaignService.getCampaign,
    /** Create a new campaign */
    createCampaign: CampaignService.createCampaign,
    /** Update an existing campaign */
    updateCampaign: CampaignService.updateCampaign,
    /** Update the status of a campaign */
    updateCampaignStatus: CampaignService.updateCampaignStatus,
};

/**
 * Submission API functions
 */
export const submissionApi = {
    /** Get submissions for a campaign */
    getSubmissions: SubmissionService.getSubmissions,
    /** Review a submission (approve/reject/etc.) */
    reviewSubmission: SubmissionService.reviewSubmission,
    /** Refresh a post */
    refreshPost: SubmissionService.refreshPost,
};
