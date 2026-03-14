import { 
    Component,
    Input,
    Output,
    EventEmitter } from '@angular/core';
import { Employee } from '../Employee/app.EmployeeModel';

@Component ({
    selector: 'grid-ui',
    standalone: false,
    templateUrl: './app.Grid.html'
})
export class GridComponent {

    gridColumns: Array<any> = [];
     gridData: Array<any> = [];  // <-- generic for any data type

    @Input("grid-columns")
    set setGridColumns(_gridColumns: Array<any>){
        this.gridColumns = _gridColumns;
    }

    @Input("grid-data")
    set setGridData(_gridData: Array<any>){
        this.gridData = _gridData;
    }


    @Output("grid-selected")
    eventEmitter: EventEmitter<any> = new EventEmitter<any>();
    SelectGrid(_selectedRow: Employee){
        this.eventEmitter.emit(_selectedRow);
    }
}