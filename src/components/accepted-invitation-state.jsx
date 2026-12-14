import romanticEmoji from './../assets/romantic-emoji.png'

export function AcceptedInvitationState({ onAdvanceState }) {
    return (
        <div className="w-[90%] flex flex-col justify-center items-center gap-4 p-4 rounded-md bg-red-800">
            <img src={ romanticEmoji } alt="Accepted invitation image" className="w-40" />
            <div className="flex flex-col justify-center items-center gap-2">
                <h1 className="font-semibold">VOCÊ DISSE SIM?</h1>
                <span>Eu estava esperando você dizer não kkkk</span>
                <button onClick={ () => onAdvanceState('datetime') } className="w-1/2 p-2 cursor-pointer bg-red-500 border border-white rounded-3xl">PRÓXIMO 🖤</button>
            </div>
        </div>
    )
}
