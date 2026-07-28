import { render, screen, waitFor } from "@testing-library/react";
import { animate, useInView, useReducedMotion } from "motion/react";
import { AnimatedCounter } from "./AnimatedCounter";

jest.mock("motion/react", () => ({
  useInView: jest.fn(),
  useReducedMotion: jest.fn(),
  animate: jest.fn(),
}));

const mockUseInView = useInView as jest.Mock;
const mockUseReducedMotion = useReducedMotion as jest.Mock;
const mockAnimate = animate as jest.Mock;

describe("AnimatedCounter", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockUseReducedMotion.mockReturnValue(false);
    mockAnimate.mockReturnValue({ stop: jest.fn() });
  });

  it("starts at 0 and does not animate until in view", () => {
    mockUseInView.mockReturnValue(false);
    render(<AnimatedCounter value={15} suffix="+" />);
    expect(screen.getByText("0+")).toBeInTheDocument();
    expect(mockAnimate).not.toHaveBeenCalled();
  });

  it("animates to the target value once in view", async () => {
    mockUseInView.mockReturnValue(true);
    mockAnimate.mockImplementation((_from, to, { onUpdate }) => {
      onUpdate(to);
      return { stop: jest.fn() };
    });

    render(<AnimatedCounter value={15} suffix="+" />);
    await waitFor(() => expect(screen.getByText("15+")).toBeInTheDocument());
  });

  it("skips the animation and shows the final value when reduced motion is preferred", () => {
    mockUseReducedMotion.mockReturnValue(true);
    mockUseInView.mockReturnValue(true);

    render(<AnimatedCounter value={11} />);
    expect(screen.getByText("11")).toBeInTheDocument();
    expect(mockAnimate).not.toHaveBeenCalled();
  });
});
