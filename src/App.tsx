import { HashRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import { HomePage } from "./components/HomePage";
import { LoginPage } from "./components/LoginPage";
import { LoginSelection } from "./components/LoginSelection";
import { ArtistLoginPage } from "./components/ArtistLoginPage";
import { CorporateLoginPage } from "./components/CorporateLoginPage";
import { CustomerLoginPage } from "./components/CustomerLoginPage";
import { ArtworkListPage } from "./components/ArtworkListPage";
import { ArtistPage } from "./components/ArtistPage";
import { CorporatePage } from "./components/CorporatePage";
import { ArtistSignupPage } from "./components/ArtistSignupPage";
import { ArtistWelcomePage } from "./components/ArtistWelcomePage";
import { ArtistProfileEditPage } from "./components/ArtistProfileEditPage";
import { ArtworkRegistrationPage } from "./components/ArtworkRegistrationPage";
import { ContractPage } from "./components/ContractPage";
import { CorporateSignupPage } from "./components/CorporateSignupPage";
import { CustomerSignupPage } from "./components/CustomerSignupPage";
import { CorporateSpacesPage } from "./components/CorporateSpacesPage";
import { CorporateTermsPage } from "./components/CorporateTermsPage";
import { ArtworkConfirmationPage } from "./components/ArtworkConfirmationPage";
import { ArtworkSelectionPage } from "./components/ArtworkSelectionPage";
import { ArtworkPublishPage } from "./components/ArtworkPublishPage";
import { ArtworkViewPage } from "./components/ArtworkViewPage";
import { ArtworkEditPage } from "./components/ArtworkEditPage";
import { ArtworkRecallPage } from "./components/ArtworkRecallPage";
import { PurchasePage } from "./components/PurchasePage";
import { CorporateDisplayRequestPage } from "./components/CorporateDisplayRequestPage";
import { ArtistDashboard } from "./components/ArtistDashboard";
import { CorporateDashboard } from "./components/CorporateDashboard";
import { CorporateSpaceDetailPage } from "./components/CorporateSpaceDetailPage";
import { CorporateArtworkDetailPage } from "./components/CorporateArtworkDetailPage";
import { CorporateProfilePage } from "./components/CorporateProfilePage";
import { CorporateSalesHistoryPage } from "./components/CorporateSalesHistoryPage";
import { ArtworkReturnRequestPage } from "./components/ArtworkReturnRequestPage";
import { ArtworkReturnConfirmationPage } from "./components/ArtworkReturnConfirmationPage";
import { DeliveryStatusPage } from "./components/DeliveryStatusPage";
import { ArtworkIssueReportPage } from "./components/ArtworkIssueReportPage";
import { ArtworkIssueReportConfirmationPage } from "./components/ArtworkIssueReportConfirmationPage";
import { ArtworkReportPage } from "./components/ArtworkReportPage";
import { ArtworkReportCompletePage } from "./components/ArtworkReportCompletePage";
import { AdminDashboard } from "./components/AdminDashboard";
import { ArtistTermsPage } from "./components/ArtistTermsPage";
import { PrivacyPolicyPage } from "./components/PrivacyPolicyPage";
import { ReportPolicyPage } from "./components/ReportPolicyPage";
import { TermsOfServicePage } from "./components/TermsOfServicePage";
import { CookiePolicyPage } from "./components/CookiePolicyPage";
import { CommercialTransactionsPage } from "./components/CommercialTransactionsPage";
import { ContactPage } from "./components/ContactPage";
import { ForgotPasswordPage } from "./components/ForgotPasswordPage";
import { CorporateFAQPage } from "./components/CorporateFAQPage";
import { CookieBanner } from "./components/CookieBanner";
import { AIArtworkPreviewPage as AIArtworkPreviewPageNew } from "./components/AIArtworkPreviewPageNew";
import { PaymentHistoryPage } from "./components/PaymentHistoryPage";
import { MyPage } from "./components/MyPage";
import { FavoritesPage } from "./components/FavoritesPage";
import { FavoriteFlowDemo } from "./components/FavoriteFlowDemo";
import { LogoutConfirmationPage } from "./components/LogoutConfirmationPage";
import { BankAccountEditPage } from "./components/BankAccountEditPage";
import { AIRecommendationReasonDemo } from "./components/AIRecommendationReasonDemo";
import EmailTemplates from "./email-templates";

import { ScrollToTop } from "./components/ScrollToTop";
import { Toaster } from "./components/ui/sonner";

export default function App() {
  return (
    <Router>
      <AuthProvider>
        <ScrollToTop />
        <Toaster />
        <CookieBanner />
        <Routes>
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login-selection" element={<LoginSelection />} />
          <Route path="/login/artist" element={<ArtistLoginPage />} />
          <Route path="/login/corporate" element={<CorporateLoginPage />} />
          <Route path="/login/customer" element={<CustomerLoginPage />} />
          <Route path="/artworks" element={<ArtworkListPage />} />
          <Route path="/artists" element={<ArtistPage />} />
          <Route path="/corporate" element={<CorporatePage />} />
          <Route path="/signup/artist" element={<ArtistSignupPage />} />
          <Route path="/signup/artist/welcome" element={<ArtistWelcomePage />} />
          <Route path="/signup/artist/profile" element={<ArtistProfileEditPage />} />
          <Route path="/signup/artist/artworks" element={<ArtworkRegistrationPage />} />
          <Route path="/signup/artist/contract" element={<ContractPage />} />
          <Route path="/signup/corporate" element={<CorporateSignupPage />} />
          <Route path="/signup/customer" element={<CustomerSignupPage />} />
          <Route path="/corporate-spaces" element={<CorporateSpacesPage />} />
          <Route path="/corporate-terms" element={<CorporateTermsPage />} />
          <Route path="/artwork-confirmation" element={<ArtworkConfirmationPage />} />
          <Route path="/artwork-selection" element={<ArtworkSelectionPage />} />
          <Route path="/artwork-publish" element={<ArtworkPublishPage />} />
          <Route path="/artwork/:artworkId" element={<ArtworkViewPage />} />
          <Route path="/artwork-edit/:artworkId" element={<ArtworkEditPage />} />
          <Route path="/artwork-recall/:artworkId" element={<ArtworkRecallPage />} />
          <Route path="/purchase/:artworkId" element={<PurchasePage />} />
          <Route path="/display/:artworkId" element={<CorporateDisplayRequestPage />} />
          <Route path="/dashboard" element={<ArtistDashboard />} />
          <Route path="/bank-account-edit" element={<BankAccountEditPage />} />
          <Route path="/corporate-dashboard" element={<CorporateDashboard />} />
          <Route path="/corporate-space/:spaceId" element={<CorporateSpaceDetailPage />} />
          <Route path="/corporate-artwork/:id" element={<CorporateArtworkDetailPage />} />
          <Route path="/corporate-profile" element={<CorporateProfilePage />} />
          <Route path="/corporate-sales-history" element={<CorporateSalesHistoryPage />} />
          <Route path="/artwork-return-request/:spaceId" element={<ArtworkReturnRequestPage />} />
          <Route path="/artwork-return-confirmation/:spaceId" element={<ArtworkReturnConfirmationPage />} />
          <Route path="/delivery-status/:spaceId" element={<DeliveryStatusPage />} />
          <Route path="/artwork-issue-report/:spaceId" element={<ArtworkIssueReportPage />} />
          <Route path="/artwork-issue-report-confirmation/:spaceId" element={<ArtworkIssueReportConfirmationPage />} />
          <Route path="/report-artwork/:artworkId" element={<ArtworkReportPage />} />
          <Route path="/report-complete" element={<ArtworkReportCompletePage />} />
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/artist-terms" element={<ArtistTermsPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/report-policy" element={<ReportPolicyPage />} />
          <Route path="/terms-of-service" element={<TermsOfServicePage />} />
          <Route path="/cookie-policy" element={<CookiePolicyPage />} />
          <Route path="/commercial-transactions" element={<CommercialTransactionsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/forgot-password" element={<ForgotPasswordPage />} />
          <Route path="/corporate-faq" element={<CorporateFAQPage />} />
          <Route path="/ai-artwork-preview" element={<AIArtworkPreviewPageNew />} />
          <Route path="/ai-recommendation-reason-demo" element={<AIRecommendationReasonDemo />} />
          <Route path="/email-templates" element={<EmailTemplates />} />
          <Route path="/payment-history" element={<PaymentHistoryPage />} />
          <Route path="/my-page" element={<MyPage />} />
          <Route path="/favorites" element={<FavoritesPage />} />
          <Route path="/favorite-flow-demo" element={<FavoriteFlowDemo />} />
          <Route path="/logout-confirmation" element={<LogoutConfirmationPage />} />

          <Route path="/" element={<HomePage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </AuthProvider>
    </Router>
  );
}