
const backgroundShape = () => {
    return (
        <div>
            {/* Yuvarlak shape - sabit ve arkada */}
            <div className="relative flex justify-center gap-10 mt-10">
                <div className="w-1/2 h-96 bg-gradient-to-tr from-backShape to-bgLight rounded-3xl left-0 rotate-45"></div>
                <div className="w-1/2 h-96 bg-gradient-to-tr from-backShape to-bgLight rounded-3xl rotate-45"></div>
            </div>

            <div className="relative flex justify-center gap-10 mt-10">
                <div className="w-1/2 h-96 bg-gradient-to-tr from-backShape to-bgLight rounded-3xl left-0 rotate-45"></div>
                <div className="w-1/2 h-96 bg-gradient-to-tr from-backShape to-bgLight rounded-3xl rotate-45"></div>
            </div>
        </div>
    )
}

export default backgroundShape