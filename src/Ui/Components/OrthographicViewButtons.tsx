import React from "react";
import { useAppController } from "../Common/AppContext";
import { useApplicationState } from "../Common/UseApplicationState";
import { OrthographicAxis } from "../../Application/Services/CameraService/OrthographicViewStrategy";
import { AXIS_COLOR_STRINGS } from "../Common/AxisColors";
import { ThemeColors } from "../Common/Theme";

interface OrthographicViewButtonDefinition {
  readonly axisId: OrthographicAxis;
  readonly backgroundColor: string;
  readonly textColor: string;
}

const VIEW_BUTTONS: ReadonlyArray<OrthographicViewButtonDefinition> = [
  {
    axisId: "+Z",
    backgroundColor: AXIS_COLOR_STRINGS.positiveZ,
    textColor: "#ffffff",
  },
  {
    axisId: "-Z",
    backgroundColor: AXIS_COLOR_STRINGS.negativeZ,
    textColor: "#1a1a1a",
  },
  {
    axisId: "+Y",
    backgroundColor: AXIS_COLOR_STRINGS.positiveY,
    textColor: "#ffffff",
  },
  {
    axisId: "-Y",
    backgroundColor: AXIS_COLOR_STRINGS.negativeY,
    textColor: "#1a1a1a",
  },
  {
    axisId: "+X",
    backgroundColor: AXIS_COLOR_STRINGS.positiveX,
    textColor: "#ffffff",
  },
  {
    axisId: "-X",
    backgroundColor: AXIS_COLOR_STRINGS.negativeX,
    textColor: "#1a1a1a",
  },
];

const BUTTON_SIZE_PX = 48;

export const OrthographicViewButtons: React.FC = () => {
  const controller = useAppController();
  useApplicationState(["VIEW_CHANGED"]);

  const activeAxisLabel = controller
    .getCameraStateService()
    .getActiveStrategy()
    .getAxisLabel();

  return (
    <div
      data-testid="orthographic-view-buttons"
      style={{
        display: "grid",
        gridTemplateColumns: `repeat(2, ${BUTTON_SIZE_PX}px)`,
        gap: "6px",
      }}
    >
      {VIEW_BUTTONS.map((buttonDefinition) => {
        const isActive = activeAxisLabel === buttonDefinition.axisId;
        return (
          <button
            key={buttonDefinition.axisId}
            type="button"
            data-testid={`ortho-view-button-${buttonDefinition.axisId}`}
            aria-pressed={isActive}
            title={`Orthographic ${buttonDefinition.axisId} view`}
            onClick={() =>
              controller.selectOrthographicView(buttonDefinition.axisId)
            }
            style={{
              width: `${BUTTON_SIZE_PX}px`,
              height: `${BUTTON_SIZE_PX}px`,
              padding: 0,
              borderRadius: "4px",
              border: isActive
                ? `2px solid ${ThemeColors.textPrimary}`
                : "1px solid rgba(0, 0, 0, 0.35)",
              backgroundColor: buttonDefinition.backgroundColor,
              color: buttonDefinition.textColor,
              fontSize: "13px",
              fontWeight: 700,
              lineHeight: 1,
              cursor: "pointer",
              boxShadow: isActive
                ? `0 0 0 2px ${ThemeColors.accent}`
                : "0 1px 3px rgba(0, 0, 0, 0.25)",
            }}
          >
            {buttonDefinition.axisId}
          </button>
        );
      })}
    </div>
  );
};
