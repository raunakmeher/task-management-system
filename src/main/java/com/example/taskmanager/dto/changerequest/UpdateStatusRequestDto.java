package com.example.taskmanager.dto.changerequest;

import com.example.taskmanager.enums.Status;
import jakarta.validation.constraints.NotNull;
import lombok.*;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class UpdateStatusRequestDto {

    @NotNull
    private Long taskId;

    @NotNull
    private Long requestedById;

    @NotNull
    private Status status;

}