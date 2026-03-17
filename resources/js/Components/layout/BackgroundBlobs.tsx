
const BackgroundBlobs = () => {
    return (
        <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none select-none">
            {/* Blob 1 - Top Left */}
            <div className="blob blob-1 absolute -top-[10%] -left-[10%] w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-3xl" />

            {/* Blob 2 - Bottom Right */}
            <div className="blob blob-2 absolute -bottom-[10%] -right-[10%] w-[60vw] h-[60vw] bg-accent/20 rounded-full blur-3xl" />

            {/* Blob 3 - Center (Subtle) */}
            <div className="blob blob-3 absolute top-[40%] left-[30%] w-[30vw] h-[30vw] bg-primary/5 rounded-full blur-3xl" />
        </div>
    );
};

export default BackgroundBlobs;
