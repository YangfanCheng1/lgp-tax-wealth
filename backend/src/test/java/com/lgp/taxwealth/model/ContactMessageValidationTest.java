package com.lgp.taxwealth.model;

import jakarta.validation.ConstraintViolation;
import jakarta.validation.Validation;
import jakarta.validation.Validator;
import org.junit.jupiter.api.BeforeAll;
import org.junit.jupiter.api.Test;

import java.util.Set;

import static org.assertj.core.api.Assertions.assertThat;

class ContactMessageValidationTest {

    private static Validator validator;

    @BeforeAll
    static void setUp() {
        validator = Validation.buildDefaultValidatorFactory().getValidator();
    }

    private Set<ConstraintViolation<ContactMessage>> validate(String name, String email, String message) {
        return validator.validate(new ContactMessage(name, email, message));
    }

    @Test
    void validMessage_noViolations() {
        assertThat(validate("Jane Smith", "jane@example.com", "Hello, I need tax advice.")).isEmpty();
    }

    @Test
    void blankName_hasViolation() {
        assertThat(validate("", "jane@example.com", "Hello, I need tax advice.")).isNotEmpty();
    }

    @Test
    void nameTooShort_hasViolation() {
        assertThat(validate("J", "jane@example.com", "Hello, I need tax advice.")).isNotEmpty();
    }

    @Test
    void nameTooLong_hasViolation() {
        assertThat(validate("a".repeat(101), "jane@example.com", "Hello, I need tax advice.")).isNotEmpty();
    }

    @Test
    void invalidEmailFormat_hasViolation() {
        assertThat(validate("Jane Smith", "not-an-email", "Hello, I need tax advice.")).isNotEmpty();
    }

    @Test
    void blankEmail_hasViolation() {
        assertThat(validate("Jane Smith", "", "Hello, I need tax advice.")).isNotEmpty();
    }

    @Test
    void messageTooShort_hasViolation() {
        assertThat(validate("Jane Smith", "jane@example.com", "Hi")).isNotEmpty();
    }

    @Test
    void messageTooLong_hasViolation() {
        assertThat(validate("Jane Smith", "jane@example.com", "a".repeat(2001))).isNotEmpty();
    }

    @Test
    void blankMessage_hasViolation() {
        assertThat(validate("Jane Smith", "jane@example.com", "")).isNotEmpty();
    }

    @Test
    void nameAtMinLength_noViolations() {
        assertThat(validate("Jo", "jane@example.com", "Hello, I need tax advice.")).isEmpty();
    }

    @Test
    void messageAtMinLength_noViolations() {
        assertThat(validate("Jane Smith", "jane@example.com", "1234567890")).isEmpty();
    }

    @Test
    void messageAtMaxLength_noViolations() {
        assertThat(validate("Jane Smith", "jane@example.com", "a".repeat(2000))).isEmpty();
    }
}
