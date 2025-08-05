import { Component, OnInit } from '@angular/core';
import { NavController, AlertController, ToastController, ModalController } from '@ionic/angular';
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
  todayEntries: FoodEntry[] = [];
  totalCarbsToday = 0;
  totalCaloriesToday = 0;

  constructor(
    private foodService: FoodService,
    private navCtrl: NavController,
    private alertController: AlertController,
    private toastController: ToastController,
    private modalController: ModalController,
    private translate: TranslateService
  ) {
    this.mealTypes = this.foodService.mealTypes;
    this.commonFoods = this.foodService.commonFoods;
  }

  ngOnInit() {
    this.loadTodayData();
  }

  loadTodayData() {
    this.todayEntries = this.foodService.getTodayEntries();
    this.totalCarbsToday = this.foodService.getTotalCarbsToday();
    this.totalCaloriesToday = this.foodService.getTotalCaloriesToday();
  }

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
      this.loadTodayData();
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

  async deleteEntry(entry: FoodEntry) {
    const alert = await this.alertController.create({
      header: this.translate.instant('DELETE_RECORD'),
      message: `${entry.foodName} ${this.translate.instant('DELETE_CONFIRM')}`,
      buttons: [
        {
          text: this.translate.instant('CANCEL'),
          role: 'cancel'
        },
        {
          text: this.translate.instant('DELETE'),
          handler: () => {
            this.foodService.deleteEntry(entry.id!);
            this.loadTodayData();
            this.showToast(this.translate.instant('RECORD_DELETED'));
          }
        }
      ]
    });

    await alert.present();
  }

  getMealTypeIcon(mealType: string): string {
    const meal = this.mealTypes.find(m => m.value === mealType);
    return meal ? meal.icon : 'restaurant-outline';
  }

  getMealTypeLabel(mealType: string): string {
    const meal = this.mealTypes.find(m => m.value === mealType);
    return meal ? meal.label : mealType;
  }

  formatTime(dateString: string): string {
    return new Date(dateString).toLocaleTimeString('tr-TR', {
      hour: '2-digit',
      minute: '2-digit'
    });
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
