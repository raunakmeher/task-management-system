package com.example.taskmanager.dto.changerequest;

import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AssignTaskRequestDto {

    @NotNull
    private Long taskId;

    @NotNull
    private Long requestedById;

    @NotNull
    private Long assigneeId;

}