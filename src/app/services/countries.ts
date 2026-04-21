import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Country } from "../modela/country.model";

@Injectable({providedIn:'root'})

export class CountriesService{
    private base_url= ' https://restcountries.com/v3.1'
    private http = inject(HttpClient)


getAll() {
  return this.http.get<Country[]>(`${this.base_url}/all?fields=name,flags,cca3,population,region`);
}

getByCode(code: string) {
  return this.http.get<Country[]>(`${this.base_url}/alpha/${code}`);
}

}
