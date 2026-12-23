
import Title from './Title.tsx'
import Footer from './Footer.tsx';
import TeamSelection from './TeamSelection.tsx';
import PlayerSelector from './PlayerSelector.tsx';
import type { Player } from './types.tsx';
import { useState } from 'react';
import { DragDropProvider } from '@dnd-kit/react';

export default function App() {
  
  const [selectedPlayers, setSelectedPlayers] = useState<(Player | null)[]>([
    null, null, null, null, null
  ]);

  const removePlayer = (index: number) => {

    const updated = [...selectedPlayers];
    updated[index] = null;
    setSelectedPlayers(updated)
  }

  


  return (
    <DragDropProvider
  onDragEnd={(event) => {
    if (event.canceled) return;

    const { source, target } = event.operation;
    if (!source || !target) return;

    const draggedPlayer = source.data?.player as Player | undefined;
    const slotIndex = target.data?.index as number | undefined;

    if (draggedPlayer && typeof slotIndex === "number") {
      if (selectedPlayers.some((p) => p?.fullname === draggedPlayer.fullname)) {
        return;
      }

      setSelectedPlayers((prev) => {
        const updated = [...prev];
        updated[slotIndex] = draggedPlayer;
        return updated;
      });
    }
  }}
>
      <div className="flex h-dvh w-full flex-col overflow-hidden">
        <Title />
        <TeamSelection selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers} removePlayer={removePlayer}/> 
        <PlayerSelector selectedPlayers={selectedPlayers} setSelectedPlayers={setSelectedPlayers}/>
        <Footer/>

      </div>
    </DragDropProvider>
  )
}

