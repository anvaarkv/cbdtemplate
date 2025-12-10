
const SectionDivider = () => {
    return (
        <div className="flex gap-4 items-center mt-14 xl:mt-28">
            <div className="h-[1px] bg-neutral-30 dark:bg-neutral-400 grow"></div>
            <div className="text-neutral-50 dark:text-neutral-600 shrink-0">
                <i className="las la-star"></i>
                <i className="las la-star"></i>
                <i className="las la-star"></i>
                <i className="las la-star"></i>
                <i className="las la-star"></i>
            </div>
            <div className="h-[1px] grow bg-neutral-30 dark:bg-neutral-400"></div>
        </div>
    );
};

export default SectionDivider;