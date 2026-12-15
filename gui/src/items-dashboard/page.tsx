import {AveragePriceThroughTime}  from "./charts/pricing-area-chart"
import {UsersItemsSectionCards} from "./components/section-cards"


export default function UsersItemDashboard(){
    return(
        <>
        <UsersItemsSectionCards/>
        <AveragePriceThroughTime/>
        </>
    )
}