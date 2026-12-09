package com.famroot.famie;

import jakarta.validation.constraints.NotBlank;

public record AskRequest(

    @NotBlank(message = "Question cannot be empty")
    String question,

    String pageContext

) {}
