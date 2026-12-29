const events = [
    {
        name: 'CINEMA',
        image: '🎬'
    },
    {
        name: 'BARZINHO',
        image: '🍺'
    },
    {
        name: 'RESTAURANTE',
        image: '🍣'
    },
    {
        name: 'CAFETERIA',
        image: '☕'
    }
]

export function EventInvitationState({ onAdvanceState, data, onChangeData }) {
    const selectedEvent = data.event

    return (
        <div className="w-[90%] flex flex-col justify-center items-center gap-4 p-4 rounded-md bg-red-800">
            <div className="w-full flex flex-col justify-center items-center gap-2">
                <h1 className="font-semibold">O QUE TÁ AFIM? 😏</h1>
                <div className="w-full flex gap-1">
                    {
                        events.map((event, i) => (
                            <div key={ i } onClick={ () => onChangeData({ event: event.name }) } className={`w-[24%] flex flex-col gap-2 items-center justify-center p-3 border rounded border-white cursor-pointer ${selectedEvent == event.name ? 'bg-red-500' : ''}`}>
                                <span>{ event.image }</span>
                                <span className="text-xs">{ event.name }</span>
                            </div>
                        ))
                    }
                </div>
                <div onClick={ () => onChangeData({ event: 'TE VIRA POHA' }) } className={`w-full flex flex-col gap-2 items-center justify-center p-3 border rounded border-white ${selectedEvent == 'TE VIRA POHA' ? 'bg-red-500' : ''}`}>
                    <span>😡</span>
                    <span className="text-xs">TE VIRA POHA</span>
                </div>
                <button disabled={ !selectedEvent } onClick={ () => onAdvanceState('result') } className="w-2/3 p-2 cursor-pointer bg-red-500 border border-white rounded-3xl disabled:opacity-50 disabled:cursor-not-allowed">BORA! 🖤</button>
            </div>
        </div>
    )
}
