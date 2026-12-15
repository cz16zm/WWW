<?php
// process-form.php - Handles Contact and Survey submissions securely

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $form_type = $_POST["form_type"] ?? "contact";
    
    if ($form_type === "survey") {
        // --- SURVEY FORM PROCESSING ---
        $recipient = "marketing@quantmethods.com";
        $subject = "QMS User Feedback Survey Response";
        
        $name = strip_tags(trim($_POST["Name_or_Institution"] ?? "Anonymous"));
        $user_email = filter_var($_POST["user_email"] ?? "", FILTER_SANITIZE_EMAIL);
        $usability = strip_tags(trim($_POST["Overall_Usability"] ?? "N/A"));
        $teaching = strip_tags(trim($_POST["Fitness_As_Teaching_Tool"] ?? "N/A"));
        $intuitiveness = strip_tags(trim($_POST["Intuitiveness_Ease_Of_Use"] ?? "N/A"));
        $improvements = strip_tags(trim($_POST["Recommendations_For_Improvement"] ?? "None provided"));
        $ai_feedback = strip_tags(trim($_POST["AI_Integration_Feedback"] ?? "None provided"));
        $models = strip_tags(trim($_POST["Next_Models_Guidance"] ?? "None provided"));

        $email_body = "New Survey Submission:\n\n";
        $email_body .= "Name / Institution: $name\n";
        $email_body .= "Email: $user_email\n\n";
        $email_body .= "--- RATINGS ---\n";
        $email_body .= "Overall Usability: $usability/10\n";
        $email_body .= "Fitness as Teaching Tool: $teaching/10\n";
        $email_body .= "Intuitiveness / Ease of Use: $intuitiveness/10\n\n";
        $email_body .= "--- RECOMMENDATIONS ---\n$improvements\n\n";
        $email_body .= "--- AI INTEGRATION ---\n$ai_feedback\n\n";
        $email_body .= "--- NEXT MODELS ---\n$models\n";

        $headers = "From: noreply@quantmethods.com\r\n";
        if (!empty($user_email)) {
            $headers .= "Reply-To: $user_email\r\n";
        }

    } else {
        // --- GENERAL CONTACT FORM PROCESSING ---
        $department = filter_var($_POST["department"] ?? "webmaster@quantmethods.com", FILTER_SANITIZE_EMAIL);
        $allowed_departments = [
            "webmaster@quantmethods.com",
            "marketing@quantmethods.com",
            "abuse@quantmethods.com",
            "support@quantmethods.com"
        ];
        
        $recipient = in_array($department, $allowed_departments) ? $department : "webmaster@quantmethods.com";
        
        $name = strip_tags(trim($_POST["name"] ?? "Anonymous"));
        $email = filter_var($_POST["email"] ?? "", FILTER_SANITIZE_EMAIL);
        $message = strip_tags(trim($_POST["message"] ?? ""));

        $subject = "QuantMethods Inquiry from " . $name;
        
        $email_body = "Name: $name\n";
        $email_body .= "Email: $email\n\n";
        $email_body .= "Message:\n$message\n";

        $headers = "From: noreply@quantmethods.com\r\n";
        if (!empty($email)) {
            $headers .= "Reply-To: $email\r\n";
        }
    }

    if (mail($recipient, $subject, $email_body, $headers)) {
        $redirect = ($form_type === "survey") ? "Survey.html" : "Contacts.html";
        header("Location: " . $redirect . "?status=success");
        exit();
    } else {
        http_response_code(500);
        echo "Server error: Unable to send email. Please try again later.";
    }
} else {
    http_response_code(403);
    echo "Access denied.";
}
?>