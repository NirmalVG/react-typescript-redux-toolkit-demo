import { useAppDispatch } from "../../hooks"
import { useAppSelector } from "../../hooks"
import { ordered, restocked } from "./icecreamSlice"

export const IcecreamView = () => {
  const numOfIcecreams = useAppSelector(
    (state) => state.icecream.numOfIcecreams
  )
  const dispatch = useAppDispatch()
  return (
    <div>
      <h2>Number of Icecreams - {numOfIcecreams}</h2>
      <button onClick={() => dispatch(ordered())}>Order Icecream</button>
      <button onClick={() => dispatch(restocked(5))}>Restock Icecream</button>
    </div>
  )
}
