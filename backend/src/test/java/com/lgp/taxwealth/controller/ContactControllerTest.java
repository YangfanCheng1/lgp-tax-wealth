package com.lgp.taxwealth.controller;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.autoconfigure.web.servlet.WebMvcTest;
import org.springframework.boot.test.mock.mockito.MockBean;
import org.springframework.http.MediaType;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.test.web.servlet.MockMvc;

import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.doThrow;
import static org.mockito.Mockito.times;
import static org.mockito.Mockito.verify;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.get;
import static org.springframework.test.web.servlet.request.MockMvcRequestBuilders.post;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.jsonPath;
import static org.springframework.test.web.servlet.result.MockMvcResultMatchers.status;

@WebMvcTest(ContactController.class)
class ContactControllerTest {

    @Autowired
    private MockMvc mockMvc;

    @MockBean
    private JavaMailSender mailSender;

    // ── Health ────────────────────────────────────────────────────────────────

    @Test
    void health_returns200AndStatusUp() throws Exception {
        mockMvc.perform(get("/api/health"))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("UP"));
    }

    // ── Valid submission ──────────────────────────────────────────────────────

    @Test
    void contact_validBody_returns200AndReceived() throws Exception {
        String body = """
                {"name":"Jane Smith","email":"jane@example.com","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("received"))
                .andExpect(jsonPath("$.message").isNotEmpty());
    }

    @Test
    void contact_validBody_sendsNotificationEmail() throws Exception {
        String body = """
                {"name":"Jane Smith","email":"jane@example.com","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk());

        verify(mailSender, times(1)).send(any(SimpleMailMessage.class));
    }

    @Test
    void contact_emailSendFails_stillReturns200() throws Exception {
        doThrow(new RuntimeException("SMTP unavailable"))
                .when(mailSender).send(any(SimpleMailMessage.class));

        String body = """
                {"name":"Jane Smith","email":"jane@example.com","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isOk())
                .andExpect(jsonPath("$.status").value("received"));
    }

    // ── Validation failures ───────────────────────────────────────────────────

    @Test
    void contact_blankName_returns400() throws Exception {
        String body = """
                {"name":"","email":"jane@example.com","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_nameTooShort_returns400() throws Exception {
        String body = """
                {"name":"J","email":"jane@example.com","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_invalidEmail_returns400() throws Exception {
        String body = """
                {"name":"Jane Smith","email":"not-an-email","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_blankEmail_returns400() throws Exception {
        String body = """
                {"name":"Jane Smith","email":"","message":"Hello, I need help with my taxes."}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_messageTooShort_returns400() throws Exception {
        String body = """
                {"name":"Jane Smith","email":"jane@example.com","message":"Hi"}
                """;

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_missingFields_returns400() throws Exception {
        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content("{}"))
                .andExpect(status().isBadRequest());
    }

    @Test
    void contact_messageTooLong_returns400() throws Exception {
        String longMessage = "a".repeat(2001);
        String body = String.format(
                "{\"name\":\"Jane Smith\",\"email\":\"jane@example.com\",\"message\":\"%s\"}",
                longMessage);

        mockMvc.perform(post("/api/contact")
                        .contentType(MediaType.APPLICATION_JSON)
                        .content(body))
                .andExpect(status().isBadRequest());
    }
}
