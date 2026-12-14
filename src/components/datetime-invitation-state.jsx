export function DatetimeInvitationState({ onAdvanceState, data, onChangeData }) {
    return (
        <div className="w-[90%] flex flex-col justify-center items-center gap-4 p-4 rounded-md bg-red-800">
            <div className="flex flex-col justify-center items-center gap-2">
                <h1 className="font-semibold">📅 QUANDO VOCÊ ESTÁ LIVRE?</h1>
                <div className="w-full">
                    <label className="text-xs">Escolha a data</label>
                    <input value={ data.date } onChange={ e => onChangeData({ date: e.target.value }) } type="date" className="w-full p-2 rounded-3xl bg-red-500" />
                </div>
                <div className="w-full">
                    <label className="text-xs">Escolha o horário</label>
                    <input value={ data.time } onChange={ e => onChangeData({ time: e.target.value }) } type="time" className="w-full p-2 rounded-3xl bg-red-500" />
                </div>
                <button disabled={ !data.date || !data.time } onClick={ () => onAdvanceState('event') } className="w-[85%] p-2 cursor-pointer bg-red-500 border border-white rounded-3xl disabled:opacity-50 disabled:cursor-not-allowed">SELECIONAR A DATA 🖤</button>
            </div>
        </div>
    )
}
