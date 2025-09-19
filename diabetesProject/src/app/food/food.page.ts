import { Component, OnInit } from '@angular/core';
import { NavController, ToastController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
import { FoodService, FoodEntry, MealType } from '../service/food.service';

@Component({
  selector: 'app-food',
  templateUrl: './food.page.html',
  styleUrls: ['./food.page.scss'],
  standalone: false
})
export class FoodPage implements OnInit {

  foodEntry: FoodEntry = {
    foodName: '',
    carbohydrates: 0,
    calories: 0,
    protein: 0,
    fat: 0,
    mealType: 'breakfast',
    portion: '1',
    notes: '',
    createdAt: new Date().toISOString()
  };

  mealTypes: MealType[] = [];
  commonFoods: any[] = [];
  showAdvanced = false;
  selectedCommonFood: any = null;
  // Günlük özet logbook'a taşındı; burada liste tutulmuyor

  // Template uyumluluğu için hesaplanan özellikler
  get totalCarbsToday(): number {
    return this.foodService.getTotalCarbsToday();
  }

  get totalCaloriesToday(): number {
    return this.foodService.getTotalCaloriesToday();
  }

  get todayEntries(): FoodEntry[] {
    return this.foodService.getTodayEntries();
  }

  constructor(
    private foodService: FoodService,
    private navCtrl: NavController,
    private toastController: ToastController,
    private translate: TranslateService
  ) {
    this.mealTypes = this.foodService.mealTypes;
    this.commonFoods = this.foodService.commonFoods;
  }

  ngOnInit() {}

  onCommonFoodSelect(event: any) {
    const selectedFood = event.detail.value;
    if (selectedFood) {
      this.selectedCommonFood = this.commonFoods.find(food => food.name === selectedFood);
      this.foodEntry.foodName = selectedFood;
      this.foodEntry.carbohydrates = this.selectedCommonFood.carbs;
      this.foodEntry.calories = this.selectedCommonFood.calories;
      this.onPortionChange();
    }
  }

  onPortionChange() {
    if (this.selectedCommonFood) {
      const portionMultiplier = parseFloat(this.foodEntry.portion);
      this.foodEntry.carbohydrates = Math.round(this.selectedCommonFood.carbs * portionMultiplier);
      this.foodEntry.calories = Math.round(this.selectedCommonFood.calories * portionMultiplier);
    }
  }

  toggleAdvanced() {
    this.showAdvanced = !this.showAdvanced;
  }

  async saveFoodEntry() {
    if (!this.foodEntry.foodName.trim()) {
      this.showToast(this.translate.instant('ENTER_FOOD_NAME'));
      return;
    }

    if (this.foodEntry.carbohydrates <= 0) {
      this.showToast(this.translate.instant('ENTER_CARBS'));
      return;
    }

    try {
      this.foodService.saveEntry(this.foodEntry);
      this.showToast(this.translate.instant('FOOD_SAVED'));
      this.resetForm();
    } catch (error) {
      this.showToast(this.translate.instant('SAVE_ERROR'));
    }
  }

  resetForm() {
    this.foodEntry = {
      foodName: '',
      carbohydrates: 0,
      calories: 0,
      protein: 0,
      fat: 0,
      mealType: 'breakfast',
      portion: '1',
      notes: '',
      createdAt: new Date().toISOString()
    };
    this.selectedCommonFood = null;
  }

  

  async showToast(message: string) {
    const toast = await this.toastController.create({
      message: message,
      duration: 2000,
      position: 'bottom',
      color: 'success'
    });
    toast.present();
  }

  goBack() {
    this.navCtrl.back();
  }
}
