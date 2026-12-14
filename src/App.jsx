import { useState } from 'react'
import { InitialInvitationState } from './components/initial-invitation-state'
import { AcceptedInvitationState } from './components/accepted-invitation-state'
import { DatetimeInvitationState } from './components/datetime-invitation-state'
import { EventInvitationState } from './components/event-invitation-state'
import { ResultInvitationState } from './components/result-invitation-state'

const invitationStates = {
  initial: InitialInvitationState,
  accepted: AcceptedInvitationState,
  datetime: DatetimeInvitationState,
  event: EventInvitationState,
  result: ResultInvitationState
}

export function App() {
  const [invitationState, setInvitationState] = useState('initial')
  const [invitationData, setInvitationData] = useState({
    date: null,
    time: null,
    event: null
  })
  const CurrentState = invitationStates[invitationState]

  function updateInvitationData(changes) {
    setInvitationData(prevData => ({
      ...prevData,
      ...changes
    }))
  }

  return (
    <main className="w-screen h-screen flex flex-col justify-center items-center bg-red-500 text-white">
      <CurrentState onAdvanceState={ setInvitationState } data={ invitationData } onChangeData={ updateInvitationData } />
    </main>
  )
}
