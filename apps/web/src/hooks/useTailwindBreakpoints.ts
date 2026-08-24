import useMediaQuery from "./useMediaQuery";

const useTailwindBreakpoints = () => {
  const isXs = useMediaQuery("(max-width: 639px)");
  const isSm = useMediaQuery("(min-width: 640px) and (max-width: 767px)");
  const isSmUp = useMediaQuery("(min-width: 640px)");
  const isMdDown = useMediaQuery("(max-width: 767px)");
  const isMd = useMediaQuery("(min-width: 768px) and (max-width: 1023px)");
  const isMdUp = useMediaQuery("(min-width: 768px)");
  const isLg = useMediaQuery("(min-width: 1024px) and (max-width: 1279px)");
  const isLgUp = useMediaQuery("(min-width: 1024px)");
  const isXl = useMediaQuery("(min-width: 1280px) and (max-width: 1535px)");
  const isXlUp = useMediaQuery("(min-width: 1280px)");
  const is2Xl = useMediaQuery("(min-width: 1536px)");

  return {
    isXs,
    isSm,
    isMd,
    isLg,
    isXl,
    is2Xl,
    isSmUp,
    isMdUp,
    isLgUp,
    isXlUp,
    isMdDown,
  };
};

export default useTailwindBreakpoints;
