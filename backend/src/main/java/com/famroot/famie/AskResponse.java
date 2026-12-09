package com.famroot.famie;

import java.util.List;

public record AskResponse(
    String answer,
    List<ReferenceResponse> references,
    boolean grounded
) {}
