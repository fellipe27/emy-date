import { useRef, useState } from 'react'
import begEmoji from './../assets/beg-emoji.png'

export function InitialInvitationState({ onAdvanceState }) {
    const [noPosition, setNoPosition] = useState(null)
    const noButtonRef = useRef(null)

    function moveNoButton() {
        const rect = noButtonRef.current.getBoundingClientRect()
        const width = noPosition?.width ?? rect.width
        const height = noPosition?.height ?? rect.height
        const maxX = window.innerWidth - width
        const maxY = window.innerHeight - height

        setNoPosition({
            x: Math.random() * maxX,
            y: Math.random() * maxY,
            width,
            height
        })
    }

    return (
        <div className="w-[90%] flex flex-col justify-center items-center gap-4 p-4 rounded-md bg-red-800">
            <img src={ begEmoji } alt="Initial invitation image" className="w-40" />
            <div>
                <h1 className="font-semibold">VOCÊ ACEITARIA IR À UM DATE COMIGO?</h1>
                <div className="w-full justify-between flex gap-4 mt-2">
                    <button onClick={ () => onAdvanceState('accepted') } className="w-1/3 p-2 cursor-pointer bg-red-500 border border-white rounded-3xl">SIM</button>
                    <button ref={ noButtonRef } style={ noPosition ? { position: 'fixed', left: noPosition.x, top: noPosition.y, width: noPosition.width, height: noPosition.height } : undefined } onMouseEnter={ moveNoButton } onTouchStart={ moveNoButton } className="w-1/3 p-2 cursor-pointer bg-red-500 border border-white rounded-3xl">NÃO</button>
                </div>
            </div>
        </div>
    )
}
